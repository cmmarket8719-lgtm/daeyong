import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand, Container, Note, PageHero } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { JsonLd, pageMeta } from "@/lib/seo";
import { getGuide, guides } from "@/lib/guides";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({ path: `/guide/${g.slug}`, title: g.title, description: g.description, keywords: g.keywords });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const url = `${site.url}/guide/${g.slug}`;
  const others = guides.filter((o) => o.slug !== g.slug);
  const [y, m, d] = g.date.split("-");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: site.url },
        { "@type": "ListItem", position: 2, name: "구매 가이드", item: `${site.url}/guide` },
        { "@type": "ListItem", position: 3, name: g.question, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      image: `${site.url}${g.image}`,
      datePublished: g.date,
      dateModified: g.date,
      inLanguage: "ko-KR",
      mainEntityOfPage: url,
      author: { "@id": `${site.url}/#manager` },
      publisher: { "@id": `${site.url}/#manager` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={g.question} desc={g.description} image={g.image} />

      <article className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-sm font-bold text-muted">
            <Link href="/guide" className="hover:text-blue">
              구매 가이드
            </Link>
            <span className="mx-2">·</span>
            <time dateTime={g.date}>
              {y}.{m}.{d}
            </time>
            <span className="mx-2">·</span>
            글 {site.managerName}
          </p>

          <div className="mt-5 rounded-lg border-l-4 border-brand bg-paper p-5 sm:p-6">
            <p className="font-black text-brand">먼저 결론부터</p>
            <p className="mt-2 text-[16px] leading-relaxed sm:text-[17px]">{g.answer}</p>
          </div>

          {g.sections.map((s) => (
            <section key={s.h2} className="mt-12">
              <h2 className="text-[22px] font-black leading-snug tracking-tight sm:text-[26px]">{s.h2}</h2>
              {s.paras?.map((p) => (
                <p key={p} className="mt-4 text-[16px] leading-[1.85] text-ink/90 sm:text-[17px]">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 space-y-2.5">
                  {s.list.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[16px] leading-relaxed sm:text-[17px]">
                      <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-blue" /> {it}
                    </li>
                  ))}
                </ul>
              )}
              {s.steps && (
                <ol className="mt-5 space-y-3">
                  {s.steps.map((st, i) => (
                    <li key={st.title} className="flex gap-4 rounded-lg border border-line p-5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue font-black text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-black sm:text-lg">{st.title}</span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-muted sm:text-base">{st.desc}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}

          <section className="mt-14">
            <h2 className="text-[22px] font-black sm:text-[26px]">자주 묻는 질문</h2>
            <dl className="mt-5 space-y-3">
              {g.faqs.map((f) => (
                <div key={f.q} className="rounded-lg bg-paper p-5">
                  <dt className="flex gap-3 font-bold sm:text-lg">
                    <span className="text-blue">Q</span>
                    {f.q}
                  </dt>
                  <dd className="mt-2 flex gap-3 text-[15px] leading-relaxed text-muted sm:text-base">
                    <span className="font-bold text-brand">A</span>
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-12 rounded-lg border border-line p-5 sm:p-6">
            <div className="flex items-end gap-3">
              <p className="font-black">같이 보시면 좋아요</p>
              <Note className="hidden sm:inline">궁금하면 전화 주세요!</Note>
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {g.related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="flex h-full items-center justify-between gap-2 rounded-md bg-paper px-4 py-3 text-[15px] font-bold transition hover:text-blue"
                  >
                    {r.label} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </article>

      <section className="border-t border-line py-12 sm:py-16">
        <Container className="max-w-3xl">
          <h2 className="text-xl font-black sm:text-2xl">다른 구매 가이드</h2>
          <ul className="mt-4 divide-y divide-line">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guide/${o.slug}`} className="group flex items-center justify-between gap-4 py-4 font-bold">
                  <span className="group-hover:text-blue">{o.question}</span>
                  <span aria-hidden className="text-muted group-hover:text-blue">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand title="우리 회사 품목으로 비교해 보세요" />
    </>
  );
}
