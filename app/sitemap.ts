import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://target-env.vercel.app";
  const now = new Date();

  const routes = [
    "",
    "/services",
    "/clients",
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
