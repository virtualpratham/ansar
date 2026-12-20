export const site = {
  name: "Ansar Abhushan Kala Kendra",
  tagline: "Gold | Diamond | Silver",
  phone: "+91 94152 94662",
  phoneHref: "tel:+919415294662",
  phoneNumbers: [
    { label: "+91 94152 94662", href: "tel:+919415294662" },
    { label: "+91 80908 09013", href: "tel:+918090809013" },
    { label: "+91 96480 84122", href: "tel:+919648084122" },
  ],
  whatsappNumber: "919415294662",
  email: "ansarabhushan0786@gmail.com",
  address: "Thana Road, Near Imam Chowk, Chakia, Chandauli, Uttar Pradesh",
  hours: "Call for showroom hours",
  mapEmbed:
    "https://www.google.com/maps?q=Thana+Road+Near+Imam+Chowk+Chakia+Chandauli+Uttar+Pradesh&output=embed",
  mapLink: "https://maps.google.com/?q=Thana+Road+Near+Imam+Chowk+Chakia+Chandauli+Uttar+Pradesh",
  instagram: "https://instagram.com",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
