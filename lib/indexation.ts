import { categoryPages } from "@/lib/category-page-data";
import { hubArticles } from "@/lib/content-hub-data";
import { productPages } from "@/lib/product-page-data";
import { siteUrl } from "@/lib/seo";

export type IndexableRouteType =
  | "Startseite"
  | "Sortiment"
  | "Einkaufsanlass"
  | "Kategorie"
  | "Content-Hub"
  | "Ratgeber"
  | "Produkt"
  | "Trust"
  | "FAQ";

export type IndexableRoute = {
  path: string;
  type: IndexableRouteType;
  priority: number;
  changeFrequency: "weekly" | "monthly";
};

export const staticIndexableRoutes: IndexableRoute[] = [
  {
    path: "/",
    type: "Startseite",
    priority: 1,
    changeFrequency: "weekly"
  },
  {
    path: "/sortiment",
    type: "Sortiment",
    priority: 0.9,
    changeFrequency: "weekly"
  },
  {
    path: "/fuer-die-brotzeit",
    type: "Einkaufsanlass",
    priority: 0.84,
    changeFrequency: "monthly"
  },
  {
    path: "/fuer-gaeste-und-buffet",
    type: "Einkaufsanlass",
    priority: 0.84,
    changeFrequency: "monthly"
  },
  {
    path: "/rezepte-und-wissen",
    type: "Content-Hub",
    priority: 0.82,
    changeFrequency: "weekly"
  },
  {
    path: "/warum",
    type: "Trust",
    priority: 0.7,
    changeFrequency: "monthly"
  },
  {
    path: "/faq",
    type: "FAQ",
    priority: 0.7,
    changeFrequency: "monthly"
  }
];

export const indexableRoutes: IndexableRoute[] = [
  ...staticIndexableRoutes,
  ...hubArticles.map((article) => ({
    path: `/rezepte-und-wissen/${article.slug}`,
    type: "Ratgeber" as const,
    priority: 0.78,
    changeFrequency: "monthly" as const
  })),
  ...productPages.map((product) => ({
    path: `/produkte/${product.slug}`,
    type: "Produkt" as const,
    priority: 0.74,
    changeFrequency: "monthly" as const
  })),
  ...categoryPages.map((category) => ({
    path: `/kategorien/${category.slug}`,
    type: "Kategorie" as const,
    priority: 0.86,
    changeFrequency: "weekly" as const
  }))
];

export const disallowedRobotsPaths = [
  "/suche",
  "/search",
  "/konto",
  "/warenkorb",
  "/checkout",
  "/login",
  "/admin",
  "/*?*filter=",
  "/*?*filters=",
  "/*?*sort=",
  "/*?*order=",
  "/*?*page=",
  "/*?*p=",
  "/*?*q=",
  "/*?*s=",
  "/*?*utm_",
  "/*?*gclid=",
  "/*?*fbclid=",
  "/*?*msclkid=",
  "/*?*session=",
  "/*?*sid=",
  "/*?*token="
];

export function canonicalUrl(path: string) {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}/`;
}

export function isIndexableCanonical(path: string) {
  return indexableRoutes.some((route) => route.path === path);
}
