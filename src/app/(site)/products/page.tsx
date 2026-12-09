import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ContactBand, Container, PageHero } from "@/components/ui";
import { productPages } from "@/lib/productPages";
import Products from "@/components/sections/Products";
import Logistics from "@/components/sections/Logistics";

export const metadata: Metadata = pageMeta({
  path: "/products",
  title: "상품·배송",
  description: "약 8만여 종 상품과 자체 물류센터, 약 60여 대의 직배송 차량으로 주문 다음 날 배송합니다.",
  keywords: ["사무용품 종류", "MRO 자재", "다음날 배송", "사무용품 직배송"],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/products")} />
      <PageHero
        title="상품·배송"
        desc="사무용품부터 현장 자재까지 약 8만여 종. 오늘 주문하시면 내일 받으십니다."
        image="/photos/fleet.webp"
        tabs={[
          { href: "#products", label: "취급 상품" },
          { href: "#delivery", label: "물류·배송" },
        ]}
      />
      <section aria-label="품목별 안내" className="border-b border-line bg-paper">
        <Container className="py-8">
          <p className="font-black">품목별로 자세히 보기</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {productPages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-3.5 text-[15px] font-bold ring-1 ring-line transition hover:text-blue hover:ring-blue"
                >
                  {p.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Products />
      <Logistics />
      <ContactBand title="찾는 상품이 있는지 먼저 물어보셔도 돼요" />
    </>
  );
}
