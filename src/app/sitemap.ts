import type { MetadataRoute } from "next";
import { events } from "@/content/events";
import { siteUrl } from "@/lib/url";

const pages = [
  "",
  "/our-story",
  "/what-we-do",
  "/leadership",
  "/members",
  "/events",
  "/gallery",
  "/join",
  "/partner",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({
      url: `${siteUrl}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/join" ? 0.9 : 0.7,
    })),
    ...events.map((e) => ({
      url: `${siteUrl}/events/${e.slug}`,
      lastModified: e.start,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
