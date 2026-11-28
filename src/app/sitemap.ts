import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fit-hit-gym.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/programs",
    "/memberships",
    "/schedule",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" || route === "/memberships" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/memberships" || route === "/programs"
          ? 0.9
          : 0.8,
  }));
}
