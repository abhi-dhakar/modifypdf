export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/processing"],
    },
    sitemap: "https://www.modifypdf.in/sitemap.xml",
  };
}
