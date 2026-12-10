import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand, Container, PageHero } from "@/components/ui";
import { JsonLd, pageMeta } from "@/lib/seo";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/guide",
  title: "기업 구매 가이드",
  description:
    "사무용품 MRO 비용 절감, 회사 구매관리 방법, 탕비실 정기 납품, 복사용지·토너 견적 받는 법까지. 총무·구매 담당자가 자주 묻는 질문에 오피스디포 담당자가 답했습니다.",
  keywords: ["사무용품 구매 방법", "MRO 가이드", "총무 구매관리", "기업 소모품 구매"],
});

export default function GuideListPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: site.url },
      { "@type": "ListItem", position: 2, name: "구매 가이드", item: `${site.url}/guide` },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        title="구매 가이드"
        desc="총무·구매 담당자분들이 상담 때 가장 많이 물어보시는 것들을 글로 정리해 두었어요."
        image="/photos/store-inside.webp"
      />
      <section className="py-16 sm:py-24">
        <Container>
          <ul className="grid gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guide/${g.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line p-6 transition hover:border-blue"
                >
                  <span className="text-lg font-black leading-snug group-hover:text-blue sm:text-xl">{g.question}</span>
                  <span className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{g.answer}</span>
                  <span className="mt-4 text-sm font-bold text-blue">글 읽기 →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-muted">
            상담 사례와 실제 견적 비교는{" "}
            <a href={site.blogUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue hover:underline">
              네이버 블로그
            </a>
            에 더 자세히 써 두었어요.
          </p>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
