# Ansar Abhushan Kala Kendra

Jewellery catalogue and staff photo manager for the Chakia showroom. The app uses React, TanStack Start, Tailwind CSS and a Nitro Node server. Supabase provides authentication, product data and photo storage.

## Deploy through GitHub and Render

1. Extract the ZIP. Open a terminal in the folder containing `package.json` and `render.yaml`. Keep both files at the repository root. Include the hidden files and folders.
2. Create an [empty GitHub repository](https://github.com/new). Leave the README, licence and .gitignore options blank. Replace the example URL below with your repository URL.

   ```sh
   git init -b main
   git add .
   git status --short
   git commit -m "Prepare showroom catalogue for Render"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

   If you already have a connected repository, work in a fresh branch of your existing clone. Keep its history and open a pull request. Never force-push over the existing project. Ensure that no real .env file is tracked.
3. In [Render](https://dashboard.render.com/), select **New → Blueprint**, connect your GitHub repository and select the branch. Render reads `render.yaml` and proposes one free Node web service. Review the plan and the name before deploying. Change the name if it is taken.
4. Enter the two values below when prompted. Copy just the values, without quotes, from the **original export's** .env file or the matching Supabase project. On macOS, press Command + Shift + . in Finder to see hidden files. The deployment ZIP intentionally omits the original .env file.

   | Render variable | Value |
   | --- | --- |
   | `VITE_SUPABASE_URL` | Project URL, typically `https://PROJECT-REF.supabase.co` |
   | `VITE_SUPABASE_PUBLISHABLE_KEY` | Browser publishable key beginning with `sb_publishable_`, or a legacy anon JWT |

   Both values are public in the browser build. Never put a secret key, service-role token or database password in these variables. Rebuild and deploy after changing either value.
5. Deploy and open the assigned HTTPS URL. Verify `/healthz` returns `{"status":"ok"}`. Open `/collections/gold` and refresh a product page. Complete the authentication settings below before using `/auth`.

### Manual Render settings

Use these only if you create a Web Service manually instead of using the Blueprint. Leave the root directory blank if you pushed the contents as above.

| Setting | Value |
| --- | --- |
| Service | Web Service, Node.js 24 |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Health check | `/healthz` |
| Environment | Both VITE variables above and `NITRO_HOST=0.0.0.0` |
| Port | Nitro reads Render's assigned `PORT` automatically |

This app renders HTML on the server. Deploying just the public assets will omit server routes. The health endpoint checks that the server responds. It does not query Supabase.

## Connect the catalogue

**Existing project.** Reuse the same Supabase project to keep its users, products and photos. If `products`, `user_roles` and the `product-images` bucket already exist and permissions work, skip database setup. Do not rerun the original migrations. If only the bucket or the role function grant is missing, review and run the final catalogue storage migration.

**New project.** In the Supabase SQL Editor, run each SQL file in `supabase/migrations/` once in filename order. The last one creates a private `product-images` bucket with a 10 MiB limit per file. The original policies allow public reads of published products and the signing of catalogue photos. Store only public-facing product photography in that bucket. Only admins can edit products and upload photos. The ZIP contains the schema and bundled catalogue, with no export of live users, database rows or uploaded photos.

### Staff login

1. In **Supabase → Authentication → URL Configuration**, set the Site URL to the deployed HTTPS origin if it is the primary site. If sharing an existing project with another live site, preserve its current Site URL. Add both exact redirect URLs below, replacing the example host with the deployed host.

   - `https://YOUR-SERVICE.onrender.com/auth`
   - `https://YOUR-SERVICE.onrender.com/admin`

   Add both paths for any custom domain as well.
2. Use email and password at `/auth`. If confirmation is enabled, follow the verification email. Google sign-in now uses Supabase directly. To use it, enable the Google provider in Supabase, enter its OAuth credentials there and add the callback shown by Supabase to Google's authorized redirect URIs. Keep provider secrets in Supabase.
3. Existing admins retain their roles on the same database. For a new admin, verify the staff account in **Authentication → Users**. Copy its user UUID and replace the placeholder below before running this once in the Supabase SQL Editor.

   ```sql
   insert into public.user_roles (user_id, role)
   values ('REPLACE-WITH-VERIFIED-USER-UUID'::uuid, 'admin')
   on conflict (user_id, role) do nothing;
   ```

4. Sign in again. Check `/admin` and `/admin-photos`. Account creation alone grants no editing privileges. Test a published item with an image and view its collection in a signed-out window.

## Run locally

Use Node.js 24 and npm. To enable live features, copy `.env.example` to `.env.local` and fill in both variables. To preview the built-in catalogue without network credentials, leave both unset. Staff access and database items are disabled in that mode.

```sh
npm ci
npm run dev
```

To reproduce the GitHub checks and run the production server locally, use the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

The tests launch a temporary production server on a separate port and check page responses, deep links, assets, 404 handling and server health. GitHub Actions runs these checks without access to live data.

## Before publishing

Review contact details and the placeholder Instagram URL in `src/lib/site.ts`. Confirm the built-in product specifications in `src/lib/catalog.ts`, the reviews and the service claims in `src/routes/index.tsx` and `src/routes/about.tsx`. The built-in products remain visible alongside uploaded products.

[Render Blueprints](https://render.com/docs/infrastructure-as-code) · [Supabase redirect settings](https://supabase.com/docs/guides/auth/redirect-urls) · [Google sign-in setup](https://supabase.com/docs/guides/auth/social-login/auth-google)
