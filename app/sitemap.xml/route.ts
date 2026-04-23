import { NextResponse } from "next/server";
import { canonicalUrl, indexableRoutes } from "@/lib/indexation";

export const dynamic = "force-static";

function sitemapEntry(url: string, priority: number, changeFrequency: string) {
  const lastModified = new Date().toISOString();

  return [
    "  <url>",
    `    <loc>${url}</loc>`,
    `    <lastmod>${lastModified}</lastmod>`,
    `    <changefreq>${changeFrequency}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>"
  ].join("\n");
}

export function GET() {
  const entries = indexableRoutes.map((route) =>
    sitemapEntry(canonicalUrl(route.path), route.priority, route.changeFrequency)
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>"
  ].join("\n");

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate"
    }
  });
}
