import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://targetenvironmentservices.lk";
  const now = new Date();

  const routes = [
    "",
    "/services",
    "/about",
    "/gallery",
    "/testimonials",
    "/pricing",
    "/faq",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/pricing" ? 0.9 : 0.8,
  }));
}
