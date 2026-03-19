export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/processing"],
    },
    sitemap: "https://modifypdf.in/sitemap.xml",
  };
}
