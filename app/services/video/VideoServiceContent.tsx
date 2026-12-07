"use client";

/**
 * 短片製作（2026-12-08 由舊手寫頁轉為統一模板），文案見 lib/service-pages/video.ts。
 * 客戶短片展示經 afterPricing 插入。舊版每條片標示的觀看數字未有公開來源，已移除。
 */
import Link from "next/link";
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { VIDEO_PAGE } from "@/lib/service-pages/video";

const SHOWCASE = [
  { category: "劇情短片", title: "用背脊唱情歌", src: "/video/yorokobi_beauty.mp4" },
  { category: "服務展示", title: "Sylfirm X 療程介紹", src: "/video/peko_beauty.mp4" },
  { category: "優惠推廣", title: "專業頭皮檢測", src: "/video/aura_tress_scalp.mp4" },
];

export default function VideoServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={VIDEO_PAGE} afterPricing={<Showcase />} />;
}

function Showcase() {
  return (
    <section id="showcase" className="py-20 bg-[#f4f8fc] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-bold tracking-wider text-[#f5a623] mb-2">Work samples</p>
          <h2 className="text-3xl font-bold text-[#0f4c81] mb-4">客戶短片作品</h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            專為手機而拍的 9:16 豎屏短片。按播放鍵觀看（預設靜音）。
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center">
          {SHOWCASE.map((v) => (
            <figure key={v.src} className="w-full max-w-[280px]">
              <div className="relative aspect-[9/16] rounded-[2.2rem] border-[7px] border-gray-900 bg-black overflow-hidden shadow-xl">
                <video
                  src={`${v.src}#t=0.1`}
                  className="absolute inset-0 w-full h-full object-cover"
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`${v.category}：${v.title}`}
                />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="inline-block text-xs font-semibold text-[#0f4c81] bg-white border border-[#e3edf6] rounded-full px-3 py-1 mb-2">
                  {v.category}
                </span>
                <p className="font-bold text-gray-900">{v.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/portfolio/" prefetch={false} className="inline-flex items-center gap-2 font-semibold text-[#0f4c81] border-b border-[#0f4c81]/30 pb-0.5 hover:border-[#0f4c81]">
            查看更多案例
          </Link>
        </div>
      </div>
    </section>
  );
}
