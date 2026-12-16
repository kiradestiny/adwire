"use client";

/**
 * 「我們使用的 AI 模型」區塊（2026-12-16）
 * 只寫「使用」，唔寫「合作夥伴」（阿里雲 ACPN 條款 7(d)）。資料見 lib/partners.ts。
 */
import { motion } from "framer-motion";
import { AI_MODELS, AI_MODELS_NOTE } from "@/lib/partners";

export default function AiModels({ title = "我們使用的 AI 模型", intro }: { title?: string; intro?: string }) {
  return (
    <section id="ai-models" className="scroll-mt-32 py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          data-mobile-visible="true"
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-bold tracking-[0.18em] uppercase mb-3 text-[#f5a623]">AI models we use</p>
          <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-4 text-[#0f4c81]">{title}</h2>
          <p className="text-gray-600 leading-relaxed md:text-lg">
            {intro ?? "唔同工作用唔同模型：客服同文件用語言模型，廣告圖用圖像模型，廣告片用影片模型。我們按效果、成本同資料要求揀，唔會一個模型用到底。"}
          </p>
        </motion.div>

        <div className="flex items-center gap-3 mb-8 text-sm text-gray-600">
          <img src="/partners/alibabacloud-color.svg" alt="" aria-hidden="true" width={28} height={28} loading="lazy" decoding="async" className="h-7 w-7" />
          <img src="/partners/alibabacloud-text.svg" alt="Alibaba Cloud" width={120} height={20} loading="lazy" decoding="async" className="h-4 w-auto" />
          <span>Model Studio 企業帳戶</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AI_MODELS.map((m) => (
            <div key={m.name} className="rounded-2xl bg-[#f4f8fc] border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-3">
                {m.logo ? (
                  <img src={m.logo} alt="" aria-hidden="true" width={36} height={36} loading="lazy" decoding="async" className="h-9 w-9" />
                ) : (
                  <span aria-hidden="true" className="h-9 w-9 rounded-lg bg-[#0f4c81] text-[#f5a623] font-bold flex items-center justify-center">
                    {m.name.slice(0, 1)}
                  </span>
                )}
                <div>
                  <h3 className="font-bold text-[#0f4c81] text-lg leading-tight">{m.name}</h3>
                  <p className="text-xs text-gray-500">{m.maker}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">{m.use}</p>
              <ul className="flex flex-wrap gap-1.5">
                {m.tags.map((t) => (
                  <li key={t} className="text-xs px-2.5 py-1 rounded-full bg-white text-[#0f4c81] border border-[#0f4c81]/10">{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-500 leading-relaxed">{AI_MODELS_NOTE}</p>
      </div>
    </section>
  );
}
