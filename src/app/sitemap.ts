import type { MetadataRoute } from "next";
import { types } from "@/data/content";
import { host } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: host }, ...types.map((t) => ({ url: `${host}/rem/${t.slug}` }))];
}
