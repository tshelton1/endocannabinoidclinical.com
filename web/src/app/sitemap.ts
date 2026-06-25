import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://endocannabinoidclinical.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/lookup",
    "/terpenes",
    "/pricing",
    "/about",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority:
      route === ""
        ? 1
        : route === "/lookup"
          ? 0.9
          : route === "/terpenes"
            ? 0.8
            : 0.7,
  }));
}
