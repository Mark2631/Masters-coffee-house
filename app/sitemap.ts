import type { MetadataRoute } from "next";

const baseUrl = "https://masters-coffee-house-marksanchez2631-1753s-projects.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/menu",
    "/cakes",
    "/locations",
    "/locations/meru"
  ];

  return routes.map((route) => ({
    url: baseUrl + route,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/menu" ? 0.9 : 0.7
  }));
}
