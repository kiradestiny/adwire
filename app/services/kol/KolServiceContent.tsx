"use client";

/**
 * KOL 網紅營銷（2026-12-08 由舊手寫頁轉為統一模板），文案見 lib/service-pages/kol.ts。
 * 合作類型圖庫經 afterPricing 插入。舊版每張圖標示的 Like／留言數字未有公開來源，已移除。
 */
import Image from "next/image";
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { KOL_PAGE } from "@/lib/service-pages/kol";

const GALLERY = [
  { category: "探店打卡", title: "Cafe 新店開幕", src: "/services/kol/cafe.webp" },
  { category: "美妝試用", title: "Skin Care 開箱", src: "/services/kol/skincare.webp" },
  { category: "活動出席", title: "年度發佈會", src: "/services/kol/event.webp", big: true },
  { category: "小紅書種草", title: "好物分享", src: "/services/kol/product.webp" },
  { category: "Threads 話題", title: "城中熱話討論", src: "/services/kol/threads.webp" },
  { category: "親子育兒", title: "親子好去處", src: "/services/kol/family.webp" },
  { category: "科技開箱", title: "Gadget 評測", src: "/services/kol/tech.webp" },
];

export default function KolServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={KOL_PAGE} afterPricing={<Gallery />} />;
}

function Gallery() {
  return (
    <section id="kol-types" className="py-20 bg-[#f4f8fc] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-bold tracking-wider text-[#f5a623] mb-2">Collaboration types</p>
          <h2 className="text-3xl font-bold text-[#0f4c81] mb-4">常見 KOL 合作形式</h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            由探店、開箱、活動出席到小紅書種草，按產品及受眾揀合適形式。
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[230px]">
          {GALLERY.map((g) => (
            <figure
              key={g.src}
              className={`relative rounded-2xl overflow-hidden bg-gray-200 ${g.big ? "col-span-2 row-span-2" : ""}`}
            >
              <Image
                src={g.src}
                alt={`${g.title}：${g.category} KOL 合作`}
                fill
                sizes={g.big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 to-transparent text-white">
                <span className="block text-[11px] font-semibold text-[#f5a623]">{g.category}</span>
                <span className="block font-bold text-sm md:text-base">{g.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
