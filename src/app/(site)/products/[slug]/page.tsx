import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand, Container, Note, PageHero, SectionHead, won } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { JsonLd, pageMeta } from "@/lib/seo";
import { categories, priceCompare } from "@/lib/content";
import { getProductPage, productPages } from "@/lib/productPages";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return productPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getProductPage(slug);
  if (!page) return {};
  return pageMeta({ path: `/products/${page.slug}`, title: page.title, description: page.description, keywords: page.keywords });
}

export default async function ProductCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getProductPage(slug);
  if (!page) notFound();

  const cats = categories.filter((c) => page.categoryNames.includes(c.name));
  const total = cats.reduce((sum, c) => sum + c.count, 0);
  const rows = priceCompare.rows.filter((r) => page.compareCats.includes(r.cat));
  const others = productPages.filter((p) => p.slug !== page.slug);
  const guide = guides.find((g) => g.related.some((r) => r.href === `/products/${page.slug}`));
  const url = `${site.url}/products/${page.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: site.url },
        { "@type": "ListItem", position: 2, name: "상품·배송", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: page.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const tabs = [
    { href: "#items", label: "취급 품목" },
    { href: "#help", label: "이렇게 해 드려요" },
    ...(rows.length ? [{ href: "#compare", label: "비교견적 예시" }] : []),
    { href: "#faq", label: "자주 묻는 질문" },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={page.h1} desc={page.heroDesc} image={page.image} tabs={tabs} />

      {/* 취급 품목 */}
      <section id="items" className="py-16 sm:py-24">
        <Container>
          <p className="text-sm font-bold text-muted">
            <Link href="/products" className="hover:text-blue">
              상품·배송
            </Link>
            <span className="mx-2">›</span>
            <span className="text-blue">{page.name}</span>
          </p>
          <div className="mt-3">
            <SectionHead title={`${page.name}, 이런 걸 주문하세요`} desc={page.intro} />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.groups.map((g) => (
              <div key={g.title} className="rounded-lg border border-line p-5">
                <h3 className="font-black">{g.title}</h3>
                <ul className="mt-3 space-y-1.5 text-[15px] text-muted">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-blue" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {cats.length > 0 && (
            <div className="mt-6 rounded-lg bg-paper p-5 sm:p-6">
              <p className="font-black">
                이 분야 취급 상품 <span className="text-brand">약 {(Math.floor(total / 100) * 100).toLocaleString("ko-KR")}여 종</span>
              </p>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {cats.map((c) => (
                  <li key={c.name} className="rounded-full bg-white px-3 py-1.5 ring-1 ring-line">
                    {c.name} <b className="tabular-nums">{c.count.toLocaleString("ko-KR")}</b>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">오피스디포 2026 B2B 회사소개서 기준 · 상품 구성은 수시로 바뀔 수 있습니다</p>
            </div>
          )}
        </Container>
      </section>

      {/* 고민 → 해결 */}
      <section id="help" className="bg-navy py-16 text-white sm:py-24">
        <Container>
          <SectionHead dark title="이런 고민 있으시죠?" />
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {page.worries.map((w) => (
              <li key={w} className="rounded-lg bg-white/8 p-5 text-[15px] ring-1 ring-white/15">
                “{w}”
              </li>
            ))}
          </ul>
          <div className="mt-12 flex items-end gap-3">
            <h2 className="text-2xl font-black sm:text-3xl">그래서 이렇게 해 드려요</h2>
            <Note className="hidden text-sun sm:inline">담당자가 직접 챙겨요</Note>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {page.howWeHelp.map((h) => (
              <div key={h.title} className="rounded-lg bg-white p-6 text-ink">
                <h3 className="text-lg font-black text-blue">{h.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{h.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 비교견적 예시 */}
      {rows.length > 0 && (
        <section id="compare" className="py-16 sm:py-24">
          <Container>
            <SectionHead title="실제 비교견적 예시" desc={priceCompare.basis} />
            <div className="mt-8 overflow-x-auto rounded-lg border border-line">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <thead className="bg-paper text-sm text-muted">
                  <tr>
                    <th className="px-4 py-3 font-bold">품목 (규격)</th>
                    <th className="px-4 py-3 font-bold">단위</th>
                    <th className="px-4 py-3 text-right font-bold">일반 쇼핑몰</th>
                    <th className="px-4 py-3 text-right font-bold">MRO 제안가</th>
                    <th className="px-4 py-3 text-right font-bold">차이</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name + r.unit} className="border-t border-line">
                      <td className="px-4 py-3 font-medium">{r.name}</td>
                      <td className="px-4 py-3 text-muted">{r.unit}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-muted">{won(r.now)}</td>
                      <td className="px-4 py-3 text-right font-bold tabular-nums">{"mroText" in r ? r.mroText : won(r.mro)}</td>
                      <td className="px-4 py-3 text-right font-black tabular-nums text-brand">
                        {Math.round((1 - r.mro / r.now) * 100)}% 낮음
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">{priceCompare.note}</p>
            <Link href="/price" className="mt-5 inline-block font-bold text-blue hover:underline">
              전체 비교견적 표와 견적 받는 순서 보기 →
            </Link>
          </Container>
        </section>
      )}

      {/* 자주 묻는 질문 */}
      <section id="faq" className="bg-paper py-16 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHead title={`${page.name} 자주 묻는 질문`} />
          <div className="mt-8 space-y-3">
            {page.faqs.map((f, i) => (
              <details key={f.q} className="group rounded-lg bg-white ring-1 ring-line open:ring-blue/40" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-bold sm:text-lg">
                  <span className="flex gap-3">
                    <span className="text-blue">Q</span>
                    {f.q}
                  </span>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper text-lg leading-none text-muted transition group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="flex gap-3 px-5 pb-6 text-[15px] leading-relaxed text-muted">
                  <span className="font-bold text-brand">A</span>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 다른 품목 */}
      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="text-xl font-black sm:text-2xl">다른 품목도 같은 몰에서</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/products/${o.slug}`}
                  className="flex items-center justify-between rounded-lg border border-line px-5 py-4 font-bold transition hover:border-blue hover:text-blue"
                >
                  {o.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] text-muted">
            주문·승인·정산 방식이 궁금하시면{" "}
            <Link href="/mall" className="font-bold text-blue hover:underline">
              MRO몰 기능
            </Link>
            , 배송 방식은{" "}
            <Link href="/products#delivery" className="font-bold text-blue hover:underline">
              물류·배송
            </Link>
            을 보세요.
          </p>
          {guide && (
            <p className="mt-2 text-[15px] text-muted">
              구매 가이드:{" "}
              <Link href={`/guide/${guide.slug}`} className="font-bold text-blue hover:underline">
                {guide.question}
              </Link>
            </p>
          )}
        </Container>
      </section>

      <ContactBand title={`${page.name}, 지금 사는 가격과 비교해 보세요`} />
    </>
  );
}
