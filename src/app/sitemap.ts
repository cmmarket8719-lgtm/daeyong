import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";
import { productPages } from "@/lib/productPages";
import { guides } from "@/lib/guides";

// 홈페이지 내용을 크게 고쳤을 때만 이 날짜를 바꿔 주세요.
// (열 때마다 오늘 날짜로 바뀌면 검색엔진이 수정 날짜를 믿지 않습니다)
const lastModified = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    ...nav.map((n) => ({ url: `${site.url}${n.href}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...productPages.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/guide`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    ...guides.map((g) => ({ url: `${site.url}/guide/${g.slug}`, lastModified: g.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
