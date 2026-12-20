import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { before, after, test } from "node:test";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

let app, origin;
before(async () => {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const port = String(probe.address().port);
  probe.close();
  await once(probe, "close");
  origin = "http://127.0.0.1:" + port;
  app = spawn(process.execPath, [".output/server/index.mjs"], {
    env: { ...process.env, PORT: port, NITRO_HOST: "0.0.0.0" },
    stdio: "inherit",
  });
  for (let i = 0; i < 80 && app.exitCode === null; i++) {
    try {
      const response = await fetch(origin + "/healthz", { signal: AbortSignal.timeout(2000) });
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { status: "ok" });
      return;
    } catch (error) {
      if (error.cause?.code !== "ECONNREFUSED") throw error;
      await delay(100);
    }
  }
  throw new Error("Server failed to start. Run npm run build before npm test.");
});
after(() => app?.kill("SIGTERM"));

for (const [path, content, status = 200] of [
  ["/", "Timeless Jewellery"],
  ["/about", "Jewellery for every celebration"],
  ["/collections", "Gold Jewellery"],
  ["/collections/gold", "Ratnavali Haar"],
  ["/product/gold-1", "Ratnavali Haar"],
  ["/auth", "Staff Sign In"],
  ["/does-not-exist", "Page not found", 404],
]) {
  test("GET " + path, async () => {
    const response = await fetch(origin + path);
    assert.equal(response.status, status);
    assert.match(response.headers.get("content-type"), /text\/html/);
    assert.ok((await response.text()).includes(content), "Missing " + content);
  });
}

test("Homepage assets are served by the production server", async () => {
  const html = await (await fetch(origin)).text();
  for (const suffix of ["css", "js", "jpg"]) {
    const path = html.match(new RegExp("/assets/[a-zA-Z0-9_.-]+[.]" + suffix))?.[0];
    assert.ok(path, "No " + suffix + " reference");
    const asset = await fetch(origin + path);
    assert.equal(asset.status, 200);
    assert.ok((await asset.arrayBuffer()).byteLength > 0);
  }
});
