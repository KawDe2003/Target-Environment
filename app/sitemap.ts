import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";
  const now = new Date();

  const mainRoutes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/pricing", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/clients", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.5, changeFrequency: "yearly" as const },
  ];

  const serviceSlugs = [
    "residential-cleaning",
    "office-commercial-cleaning",
    "deep-cleaning",
    "move-in-move-out-cleaning",
    "carpet-upholstery-cleaning",
    "post-construction-cleaning",
    "disinfection-sanitization",
    "window-glass-cleaning",
  ];

  const serviceRoutes = serviceSlugs.map((slug) => ({
    path: `/services/${slug}`,
    priority: 0.9,
    changeFrequency: "weekly" as const,
  }));

  return [...mainRoutes, ...serviceRoutes].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
