"use client";

/**
 * WhatsApp API 頁「我們推介嘅平台：Wati」區塊（2026-12-16）
 * 字眼及連結規則見 lib/partners.ts。主 CTA 仍然係 WhatsApp ADWire（設定服務），
 * Wati 連結係次 CTA，帶 rel="sponsored" 及披露句。
 */
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import { WATI_DISCLOSURE, WATI_GO_PATH, WATI_REASONS } from "@/lib/partners";
import { trackWatiClick } from "./track";

export default function WatiPlatform({ placement = "whatsapp-api-page" }: { placement?: string }) {
  return (
    <section id="wati" className="scroll-mt-32 py-16 md:py-24 bg-[#f4f8fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          data-mobile-visible="true"
          className="grid lg:grid-cols-[1fr_1.15fr] gap-10 items-center"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase mb-3 text-[#f5a623]">Recommended platform</p>
            <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-4 text-[#0f4c81]">我們推介嘅平台：Wati</h2>
            <p className="text-gray-600 leading-relaxed md:text-lg mb-6">
              ADWire 係 Wati 聯盟計劃夥伴（Affiliate Partner）。大部分香港中小企用 WhatsApp API，我們會建議用 Wati 做共用收件箱同自動回覆，
              再由我們幫你完成 Meta 驗證、自動化流程同系統對接。
            </p>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center justify-center mb-6">
              {/* Wati 官方 logo 原檔（wati.io/branding），唔可以改比例或顏色 */}
              <img src="/partners/wati.svg" alt="Wati 標誌" width={220} height={75} loading="lazy" decoding="async" className="h-14 w-auto" />
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hello ADWire，我想用 Wati 設定 WhatsApp API，想了解設定流程同費用。")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3 rounded-full font-bold hover:bg-[#ffb940] transition-colors"
              >
                <MessageCircle size={18} /> 搵 ADWire 幫手設定
              </a>
              <a
                href={WATI_GO_PATH}
                target="_blank"
                rel="sponsored noopener"
                onClick={() => trackWatiClick(placement)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold bg-white text-[#0f4c81] border border-[#0f4c81]/20 hover:bg-blue-50 transition-colors"
              >
                睇 Wati 方案及價錢 <ExternalLink size={16} />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500 leading-relaxed">{WATI_DISCLOSURE}</p>
          </div>

          <ul className="grid gap-4">
            {WATI_REASONS.map((r) => (
              <li key={r.title} className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-4">
                <CheckCircle2 size={22} className="text-[#f5a623] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#0f4c81] text-lg mb-1">{r.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
                </div>
              </li>
            ))}
            <li className="text-sm text-gray-500 leading-relaxed px-1">
              如果你已經用緊其他平台（例如 SleekFlow、respond.io），我們一樣可以幫你設定同對接，唔一定要轉 Wati。
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
