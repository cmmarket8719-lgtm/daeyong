// RSS 피드 (/rss.xml): 네이버 서치어드바이저에 제출하면 새 글을 더 빨리 수집해 갑니다.
// 구매 가이드(src/lib/guides.ts)에 글을 추가하면 자동으로 여기에 들어갑니다. 최신 글이 위로 옵니다.
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** "2026-12-10" → RSS 날짜 형식 (한국 시간 오전 9시) */
function rssDate(d: string) {
  return new Date(`${d}T09:00:00+09:00`).toUTCString();
}

export function GET() {
  const items = [...guides].sort((a, b) => b.date.localeCompare(a.date));
  const latest = items[0]?.date;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(`오피스디포 기업 MRO 구매 가이드 · ${site.managerName}`)}</title>
  <link>${site.url}/guide</link>
  <description>${esc("사무용품·복사용지·탕비용품 기업 구매, 총무·구매 담당자가 자주 묻는 질문에 오피스디포 담당자가 답합니다.")}</description>
  <language>ko</language>
  <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>${latest ? `\n  <lastBuildDate>${rssDate(latest)}</lastBuildDate>` : ""}
${items
  .map(
    (g) => `  <item>
    <title>${esc(g.question)}</title>
    <link>${site.url}/guide/${g.slug}</link>
    <guid isPermaLink="true">${site.url}/guide/${g.slug}</guid>
    <description>${esc(g.answer)}</description>
    <pubDate>${rssDate(g.date)}</pubDate>
  </item>`,
  )
  .join("\n")}
</channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
