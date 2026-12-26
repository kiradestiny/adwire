/**
 * 服務頁「確實改動過」的日期：sitemap lastmod 同服務頁 JSON-LD dateModified 共用同一份。
 * 只可以喺該頁內容真係改咗先更新日期；全站一齊推日期會令 Google 唔再信 lastmod。
 * 2026-12-08：9 個舊服務頁轉統一模板；2026-10-25：PR #6 五個服務頁改版。
 */
export const SERVICE_PAGE_LAST_UPDATED: Record<string, string> = {
  '/services/ads/': '2026-12-26',
  '/services/social/': '2026-12-23',
  '/services/video/': '2026-12-26',
  '/services/kol/': '2026-12-23',
  '/services/threads-seeding/': '2026-12-26', // 2026-12-13 新增 Threads 打手／真人 Seeding 頁；2026-12-26 接駁可公開案例與匿名實錄
  '/services/production/': '2026-12-23',
  '/services/automation/': '2026-12-08',
  '/services/consulting/': '2026-12-08',
  '/services/education/': '2026-12-14', // 2026-12-14 加 CITG 及學校採購門檻
  '/services/dtspp/':       '2026-12-14', // 2026-12-14 新增
  '/services/ngo-system/':  '2026-12-26', // 2026-12-14 新增；2026-12-26 Title/Desc 補「社福機構」
  '/services/ai-training/': '2026-12-14', // 2026-12-14 新增
  '/services/enterprise/':  '2026-12-26', // 2026-12-14 新增；2026-12-26 更新公開企業案例展示
  '/services/healthcare/': '2026-12-08',
  '/services/seo/':    '2026-12-26',
  '/services/geo/':    '2026-12-26',
  '/services/web/':    '2026-12-23',
  '/services/ecommerce/': '2026-12-10',
  '/services/ai/':     '2026-12-10',
  '/services/ai-agency/': '2026-10-25',
  '/services/china-market/':     '2026-11-01', // 2026-11-01 小紅書專業號、90 日路線圖、合作方式、新圖
  '/services/bud-fund/':         '2026-12-23', // 2026-12-07 新增 BUD 專項基金供應商頁
  '/services/ai-video/':         '2026-12-14', // 2026-12-07 新增；2026-12-14 加 AI 廣告片及 AI 微電影
  '/services/crm-erp/':          '2026-12-23', // 2026-12-07 新增 CRM／ERP 系統導入頁
  '/services/whatsapp-api/':     '2026-12-23', // 2026-12-07 新增 WhatsApp Business API 頁
  '/services/system/':           '2026-12-23', // 2026-12-10 全面升級 CRO 保障、客製化組合及 FAQ
  '/services/pos-system/':       '2026-12-23', // 2026-12-08 新增 POS 系統導入及對接頁
  '/services/membership-system/': '2026-12-23', // 2026-12-08 新增會員系統頁
  '/services/property-management-system/': '2026-12-08', // 2026-12-08 新增物業管理系統頁
  '/services/hong-kong-market/': '2026-11-01', // 2026-11-01 重點速覽、繁簡英摘要、路線圖、新圖
}
