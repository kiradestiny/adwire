import { fundingEditorial } from "./funding-editorial";
import type { BlogPost } from "./blogData";

type Photo = { heading: string; src: string; alt: string; caption: string };
type Feature = { cover: string; alt: string; figures: Photo[] };

// Apply the same photos to the static and CMS copies of these articles.
export const threadsEditorial: Record<string, Feature> = {
  "threads-vs-instagram-vs-xiaohongshu": {
    "cover": "/editorial/blog/threads-vs-instagram-vs-xiaohongshu-hk.webp",
    "alt": "三位朋友喺香港街頭用手機比較社交平台內容",
    "figures": [
      {
        "heading": "三、按行業點揀？",
        "src": "/editorial/blog/figures/hk-cafe-food-content.webp",
        "alt": "攝影師喺茶餐廳拍攝菠蘿包同奶茶",
        "caption": "同一個菠蘿包，IG 可以影酥皮層次，Threads 可以問大家鍾意熱食定夾凍牛油。"
      },
      {
        "heading": "四、三個平台點配合？",
        "src": "/editorial/blog/figures/beauty-product-comparison.webp",
        "alt": "護膚品店員向顧客介紹產品",
        "caption": "客人喺店內最常問嘅問題，可以用嚟開 Threads 話題，再整理成小紅書比較筆記。"
      }
    ]
  },
  "threads-negative-comments-crisis-sop": {
    "cover": "/editorial/blog/threads-negative-comments-crisis-sop-hk.webp",
    "alt": "咖啡店負責人喺櫃枱查看手機上嘅顧客留言",
    "figures": [
      {
        "heading": "三、第二步：分級",
        "src": "/editorial/blog/figures/customer-feedback-triage.webp",
        "alt": "客服人員戴住耳機，喺電腦前跟進顧客意見",
        "caption": "先分清楚係一般查詢、個別投訴，定係需要即時升級處理嘅事件。"
      },
      {
        "heading": "六、第五步：檢討",
        "src": "/editorial/blog/figures/cafe-order-review.webp",
        "alt": "咖啡店團隊喺吧枱核對外賣訂單",
        "caption": "回覆負評之後，記低邊個環節出錯，以及下次點樣避免。"
      }
    ]
  },
  "zhongcao-meaning-threads-xiaohongshu": {
    "cover": "/editorial/blog/zhongcao-meaning-threads-xiaohongshu-hk.webp",
    "alt": "兩位顧客喺香水店分享試香體驗",
    "figures": [
      {
        "heading": "二、種草係點樣發生？",
        "src": "/editorial/blog/figures/skincare-texture-trial.webp",
        "alt": "創作者對住手機鏡頭示範護膚品用法",
        "caption": "「搽完幾耐先吸收？」一個親身試過先答到嘅問題，往往比一句「好好用」更有參考價值。"
      },
      {
        "heading": "四、香港品牌種草的三個做法",
        "src": "/editorial/blog/figures/local-noodle-review.webp",
        "alt": "美食創作者用手機拍攝剛上枱嘅熱麵",
        "caption": "餐飲分享可以寫埋等位時間、分量同口感，方便讀者判斷啱唔啱自己。"
      }
    ]
  },
  "ai-social-listening-hong-kong-guide": {
    "cover": "/editorial/blog/ai-social-listening-hong-kong-guide-hk.webp",
    "alt": "分析員查看社交媒體話題走勢圖",
    "figures": [
      {
        "heading": "二、香港品牌應該監察咩？",
        "src": "/editorial/blog/figures/customer-questions-bakery.webp",
        "alt": "餅店職員喺蛋撻櫃前聆聽顧客提問",
        "caption": "由門市常見問題開始，收集客人真正會講嘅字眼，連廣東話俗稱都記低。"
      },
      {
        "heading": "四、ADWire 話題雷達點用？",
        "src": "/editorial/blog/figures/social-listening-topic-review.webp",
        "alt": "團隊用便條同圖表將社交討論分類",
        "caption": "睇到討論量升，就抽幾則原帖讀埋上文下理，先決定品牌應唔應該回應。"
      }
    ]
  },
  "buy-threads-followers-worth-it": {
    "cover": "/editorial/blog/buy-threads-followers-worth-it-hk.webp",
    "alt": "服裝店店主一邊講電話，一邊查看另一部手機",
    "figures": [
      {
        "heading": "三、點樣分辨假粉？",
        "src": "/editorial/blog/figures/follower-profile-review.webp",
        "alt": "分析員喺手提電腦抽查多個追蹤者帳號",
        "caption": "抽查帳號活動同留言內容，單靠頭像或者一個數字，好難判斷係咪假粉。"
      },
      {
        "heading": "四、三個代替方法",
        "src": "/editorial/blog/figures/pop-up-customer-feedback.webp",
        "alt": "兩位顧客喺市集討論外套嘅款式",
        "caption": "將客人試衫時問嘅尺寸同剪裁問題寫成帖文，吸引真正對產品有興趣嘅人。"
      }
    ]
  },
  "threads-algorithm-traffic-guide": {
    "cover": "/editorial/blog/threads-algorithm-traffic-guide-hk.webp",
    "alt": "香港電車上嘅乘客用手機瀏覽動態消息",
    "figures": [
      {
        "heading": "二、由訊號推返實戰做法",
        "src": "/editorial/blog/figures/ceramics-creator-demo.webp",
        "alt": "陶藝創作者對住手機展示手製杯",
        "caption": "展示製作過程，再問讀者平時點揀杯，回覆就有具體內容可以傾。"
      },
      {
        "heading": "四、真人 Seeding 點樣幫到流量？",
        "src": "/editorial/blog/figures/basketball-community-discussion.webp",
        "alt": "兩位球友喺籃球場邊坐低傾偈",
        "caption": "運動用品要引起討論，可以由球友實際遇到嘅場地、天氣同使用感受入手。"
      }
    ]
  },
  "threads-new-brand-30-day-plan": {
    "cover": "/editorial/blog/threads-new-brand-30-day-plan-hk.webp",
    "alt": "初創品牌店主喺工作室用手機拍攝新款布袋",
    "figures": [
      {
        "heading": "三、第 1 週：帳號同內容方向",
        "src": "/editorial/blog/figures/monthly-post-calendar.webp",
        "alt": "用月曆同便條規劃新品牌嘅發帖時間",
        "caption": "第一週先排好幾個可以持續寫嘅主題，記得預留時間回覆留言。"
      },
      {
        "heading": "六、第 4 週：睇數字，決定下一步",
        "src": "/editorial/blog/figures/brand-monthly-report.webp",
        "alt": "網店店主喺包裝工作枱前檢視走勢圖",
        "caption": "月底揀出帶來有用回覆同查詢嘅帖文，決定下個月延續邊個話題。"
      }
    ]
  },
  "threads-dashou-pricing-guide": {
    "cover": "/editorial/blog/threads-dashou-pricing-guide-hk.webp",
    "alt": "報價單、計數機同筆放喺工作枱上",
    "figures": [
      {
        "heading": "二、影響價錢的五個因素",
        "src": "/editorial/blog/figures/campaign-production-cost.webp",
        "alt": "拍攝團隊為服裝產品調整燈光",
        "caption": "報價有冇包試用、拍攝同修改？先對齊交付範圍，再比較單價。"
      },
      {
        "heading": "六、比較報價核對清單",
        "src": "/editorial/blog/figures/seeding-quote-review.webp",
        "alt": "用筆逐項核對兩份推廣報價",
        "caption": "將原帖、留言、參與帳號數同報告要求分開列明，兩份報價先比較得到。"
      }
    ]
  },
  "threads-ads-hong-kong-guide": {
    "cover": "/editorial/blog/threads-ads-hong-kong-guide-hk.webp",
    "alt": "創作人用手機同燈光拍攝罐裝飲品廣告",
    "figures": [
      {
        "heading": "三、Threads 廣告素材規格",
        "src": "/editorial/blog/figures/drink-ad-creative-variants.webp",
        "alt": "設計師喺螢幕比較兩款飲品廣告構圖",
        "caption": "試唔同構圖時，先用手機預覽，確認產品同重點喺細畫面都睇得清。"
      },
      {
        "heading": "四、預算點分配？",
        "src": "/editorial/blog/figures/social-ad-budget-review.webp",
        "alt": "廣告人員喺手提電腦查閱廣告走勢",
        "caption": "加預算前，先按版位比較相同目標嘅成效，避免只睇曝光量。"
      }
    ]
  },
  "threads-dashou-company-how-to-choose": {
    "cover": "/editorial/blog/threads-dashou-company-how-to-choose-hk.webp",
    "alt": "品牌代表同顧問喺會議室審閱推廣作品集",
    "figures": [
      {
        "heading": "三、簽約前要問的 10 條問題",
        "src": "/editorial/blog/figures/agency-briefing-meeting.webp",
        "alt": "品牌負責人喺會議上向顧問提問",
        "caption": "簽約前問清楚邊個負責審稿、跟進留言，同埋遇到爭議時由邊個決定暫停。"
      },
      {
        "heading": "五、ADWire 點做？",
        "src": "/editorial/blog/figures/agency-case-study-review.webp",
        "alt": "顧問向客戶展示有實例嘅作品冊",
        "caption": "睇案例時，要求對方解釋揀人準則、帖文角度，同埋點核對成效。"
      }
    ]
  },
  "threads-dashou-account-ban-risk": {
    "cover": "/editorial/blog/threads-dashou-account-ban-risk-hk.webp",
    "alt": "戴眼鏡嘅品牌負責人神情認真，查看手機通知",
    "figures": [
      {
        "heading": "三、香港法例：《商品說明條例》要留意咩？",
        "src": "/editorial/blog/figures/product-claims-check.webp",
        "alt": "店主對照產品標籤同供應商文件",
        "caption": "發帖前逐項核對產品描述，保留可以支持相關說法嘅資料。"
      },
      {
        "heading": "四、點樣做先安全啲？品牌檢查清單",
        "src": "/editorial/blog/figures/creator-collaboration-review.webp",
        "alt": "兩位創作者喺拍攝前用平板核對合作內容",
        "caption": "合作前講清楚點披露商業關係，亦要留空間俾創作者講真實體驗。"
      }
    ]
  },
  "threads-seeding-what-is-threads-dashou": {
    "cover": "/editorial/blog/threads-seeding-what-is-threads-dashou-hk.webp",
    "alt": "三位朋友喺香港餐廳邊食點心邊傾偈",
    "figures": [
      {
        "heading": "三、Threads 打手一般點做？",
        "src": "/editorial/blog/figures/coffee-tasting-creator.webp",
        "alt": "咖啡師向創作者介紹咖啡豆同試飲感受",
        "caption": "以咖啡店為例，先試飲，再由創作者用自己嘅說話形容風味。"
      },
      {
        "heading": "五、成效點量度？",
        "src": "/editorial/blog/figures/bookshop-customer-visit.webp",
        "alt": "書店店主將購物袋交俾手持電話嘅顧客",
        "caption": "如果目標係帶動到店，可以配合專屬優惠碼，記錄有幾多人實際使用。"
      }
    ]
  }
};

export const articleEditorial: Record<string, Feature> = {
  "wati-pricing-hong-kong": {
    "cover": "/editorial/blog/wati-pricing-hong-kong-cover.webp",
    "alt": "香港公司職員用計數機核對平台月費同訊息賬單",
    "figures": [
      {
        "heading": "點查 Wati 帳單突然貴咗？",
        "src": "/editorial/blog/figures/wati-pricing-hong-kong-editorial.webp",
        "alt": "兩位香港公司同事對照 Wati 平台用量同訊息費預算",
        "caption": "核對月費同訊息費時，用同一個帳單週期對照方案、號碼及訊息分類。 圖為情境示意。"
      }
    ]
  },
  "whatsapp-api-cost-hong-kong": {
    "cover": "/editorial/blog/whatsapp-api-cost-hong-kong-cover.webp",
    "alt": "香港企業職員一邊看手機訊息一邊核對桌上月結單",
    "figures": [
      {
        "heading": "三個香港商戶月費試算",
        "src": "/editorial/blog/figures/whatsapp-api-cost-hong-kong-editorial.webp",
        "alt": "香港公司會計人員按送達則數拆解 WhatsApp API 訊息費",
        "caption": "用送達則數、範本分類同各號碼嘅免費額度核對月結單。 圖為情境示意。"
      }
    ]
  },
  "whatsapp-api-platform-comparison-hong-kong": {
    "cover": "/editorial/blog/whatsapp-api-platform-comparison-hong-kong-cover.webp",
    "alt": "香港營運團隊一齊睇電腦比較客服平台",
    "figures": [
      {
        "heading": "點用同一個情境試清楚邊個抵？",
        "src": "/editorial/blog/figures/whatsapp-api-platform-comparison-hong-kong-editorial.webp",
        "alt": "香港中小企團隊在會議桌上對照三個對話平台的試用記錄",
        "caption": "比較客服平台時，三個試用帳戶用同一套實際查詢同跟進流程。 圖為情境示意。"
      }
    ]
  },
  "whatsapp-auto-reply-setup-guide": {
    "cover": "/editorial/blog/whatsapp-auto-reply-setup-guide-cover.webp",
    "alt": "香港咖啡店店員打烊前把電話放到收銀枱旁",
    "figures": [
      {
        "heading": "用免費 WhatsApp Business App 設自動回覆",
        "src": "/editorial/blog/figures/whatsapp-auto-reply-setup-guide-editorial.webp",
        "alt": "香港店主用電話同電腦查看顧客查詢及設定自動回覆",
        "caption": "用一個店外號碼實測營業時間、假期同人工接手流程。 圖為情境示意。"
      }
    ]
  },
  "wan-3-happywan-ai-video-ads-hong-kong": {
    "cover": "/editorial/blog/wan-3-happywan-ai-video-ads-hong-kong-cover.webp",
    "alt": "香港影片製作團隊用攝影機同監看螢幕拍攝產品素材",
    "figures": [
      {
        "heading": "預算點估？點避免生成十次先有一個可用鏡頭？",
        "src": "/editorial/blog/figures/wan-3-happywan-ai-video-ads-hong-kong-editorial.webp",
        "alt": "香港影片剪接師在工作室比較 AI 產品鏡頭與實拍素材",
        "caption": "先喺剪接時間線用短鏡頭試節奏，再決定邊幾個鏡頭值得加長或重做。 圖為情境示意。"
      }
    ]
  },
  ...threadsEditorial,
  ...fundingEditorial,
  "undesirable-medical-advertisements-ordinance-cap-231-guide": {
    "cover": "/editorial/blog/undesirable-medical-advertisements-ordinance-cap-231-guide.webp",
    "alt": "香港市場推廣人員在桌前對照電腦上的美容廣告和印刷稿",
    "figures": [
      {
        "heading": "Cap 231 管咩？三類受限制廣告",
        "src": "/editorial/blog/figures/cap-231-health-product-ad-claims.webp",
        "alt": "市場推廣人員用鉛筆核對保健品廣告稿上的產品聲稱",
        "caption": "審稿時，把產品實際用途、文案聲稱同圖片放埋一齊睇，核對讀者會點理解。圖為情境示意。"
      },
      {
        "heading": "發布前 8 項自查清單",
        "src": "/editorial/blog/figures/cap-231-cross-channel-ad-review.webp",
        "alt": "市場推廣人員查看手機宣傳版面，桌上放有廣告印刷稿",
        "caption": "發布前，用手機打開網站同社交版本，再對照印刷稿，留意有冇同一句聲稱被搬到其他渠道。圖為情境示意。"
      }
    ]
  },
  "clinic-licence-small-practice-exemption-hong-kong": {
    "cover": "/editorial/blog/clinic-licence-small-practice-exemption-hong-kong.webp",
    "alt": "香港診所接待處內，醫生與職員一起翻閱文件",
    "figures": [
      {
        "heading": "而家仲可以申請嗎？時間表一覽",
        "src": "/editorial/blog/figures/hong-kong-clinic-licence-application-documents.webp",
        "alt": "診所平面圖、文件和量尺放在辦公桌上",
        "caption": "準備申請時，按處所整理平面圖、使用權相關文件及服務資料，方便同事逐項核對。圖為情境示意。"
      },
      {
        "heading": "點樣查診所有冇牌照或者豁免書？",
        "src": "/editorial/blog/figures/hong-kong-clinic-licence-register-address-check.webp",
        "alt": "診所職員用電腦查閱名冊並對照手上的資料",
        "caption": "查冊時按實際地址核對樓層同單位。同一品牌有多間分店，就逐間查。畫面為示意。"
      }
    ]
  },
  "mdacs-hkmd-medical-device-listing-check-hong-kong": {
    "cover": "/editorial/blog/mdacs-hkmd-medical-device-listing-check-hong-kong.webp",
    "alt": "診所職員對照醫療器械包裝與平板上的產品資料",
    "figures": [
      {
        "heading": "MDACS 點查？4 步核對 HKMD 編號同型號",
        "src": "/editorial/blog/figures/mdacs-hkmd-device-model-package-check.webp",
        "alt": "診所職員將密封器械包裝的標籤同紙本清單對照",
        "caption": "用實物標籤核對產品全名、製造商同型號，再比對官方表列紀錄。圖為情境示意。"
      },
      {
        "heading": "3 月 1 日前，診所負責人要做咩？",
        "src": "/editorial/blog/figures/mdacs-clinic-stock-verification.webp",
        "alt": "診所職員在庫存櫃旁盤點器械，並以黃標記錄待核實的貨品",
        "caption": "盤點時將待核實嘅型號另行標記，方便下一次採購同跨期預約前覆查。圖為情境示意。"
      }
    ]
  },
  "google-ads-medical-aesthetics-policy-hong-kong-2027": {
    "cover": "/editorial/blog/google-ads-medical-aesthetics-policy-hong-kong-2027.webp",
    "alt": "香港醫美診所負責人與醫生一起在電腦前檢視網站及廣告資料（示意圖）",
    "figures": [
      {
        "heading": "3 月 1 日前，診所點樣查 MDACS 表列同藥物註冊？",
        "src": "/editorial/blog/figures/hk-clinic-mdacs-product-check.webp",
        "alt": "診所工作枱上的器械包裝、藥瓶、掃描器及採購紀錄冊（示意圖）",
        "caption": "核對時要看產品全名、型號和適用的註冊或表列紀錄。條碼只方便盤點，不能證明產品符合規定。"
      },
      {
        "heading": "同一個網站有儀器美容同注射療程，使唔使拆開兩個？",
        "src": "/editorial/blog/figures/hk-beauty-medical-website-separation.webp",
        "alt": "市場部同事對照美容護理網站和醫療診所網站的頁面設計（示意圖）",
        "caption": "分站前先走一遍預約流程，確認服務由誰提供、查詢交給誰，以及哪個團隊可以查閱資料。"
      },
      {
        "heading": "舊客名單、再營銷、GA4 同 WhatsApp 資料點處理？",
        "src": "/editorial/blog/figures/clinic-aggregate-booking-report-privacy.webp",
        "alt": "診所職員對照紙本預約統計與只顯示匯總數字的電腦報表",
        "caption": "每月按渠道匯總有效查詢、確認預約同到店數，管理層可以用合計數字睇成效。圖為情境示意。"
      }
    ]
  },
  "meta-muse-hong-kong-small-business-ads-guide": {
    "cover": "/editorial/blog/meta-muse-hong-kong-small-business-ads-guide-hk.webp",
    "alt": "香港餐廳內，一位女士用手機查閱聚餐選擇",
    "figures": [
      {
        "heading": "顧客用 Muse 找餐廳，商戶網頁要寫清楚甚麼？",
        "src": "/editorial/blog/figures/muse-private-room-dining.webp",
        "alt": "香港中式餐廳設有圓桌及餐具的獨立房間",
        "caption": "八位客人預訂獨立房間時，最想知道的是包房最低消費、服務費和最後需要支付的總額。"
      },
      {
        "heading": "如何把 WhatsApp 查詢追蹤至實際成交？",
        "src": "/editorial/blog/figures/muse-customer-booking-calendar.webp",
        "alt": "職員在電腦前核對預約日程，桌上放有電話和場地照片",
        "caption": "把查詢編號與預約日期連繫起來，改期後仍可追蹤同一宗生意。"
      }
    ]
  },
  ...{
  "dtspp-2-25000-sme-ai-cybersecurity-funding": {
    "cover": "/editorial/blog/dtspp-2-25000-sme-ai-cybersecurity-funding-hk.webp",
    "alt": "香港咖啡店負責人與同事用平板電腦查看營運資料",
    "figures": [
      {
        "heading": "只有 HK$25,000 預算，可以做哪些 AI 項目？",
        "src": "/editorial/blog/figures/sme-invoice-verification.webp",
        "alt": "書桌上放有供應商單據、貨物和顯示入賬資料的電腦",
        "caption": "試行發票自動化時，可先比較原單據與系統擷取的欄位，再決定哪些資料適合自動匯入。"
      },
      {
        "heading": "各行業如何運用 AI 和自動化減省工時？",
        "src": "/editorial/blog/figures/warehouse-order-review.webp",
        "alt": "倉務人員掃描貨物條碼，核對訂單及存貨",
        "caption": "批發商可用同款貨品的不同包裝單位測試系統，避免把整箱訂單當作散件處理。"
      }
    ]
  },
  "enterprise-ai-agent-security-data-protection-hk": {
    "cover": "/editorial/blog/enterprise-ai-agent-security-data-protection-hk.webp",
    "alt": "香港企業資訊科技團隊在辦公室檢視系統帳戶及存取權限",
    "figures": [
      {
        "heading": "企業 AI 知識庫如何防止跨部門資料外洩？",
        "src": "/editorial/blog/figures/staff-security-key.webp",
        "alt": "手提電腦旁的硬件保安密鑰及職員證",
        "caption": "登入時核實身分，檢索文件時再按職責核對權限，兩個步驟各有作用。"
      },
      {
        "heading": "發現資料可能外洩，企業應如何處理？",
        "src": "/editorial/blog/figures/enterprise-recovery-check.webp",
        "alt": "資訊科技人員在機房查看系統還原進度",
        "caption": "還原演練除了計時，還應由業務部門核對交易紀錄及權限。"
      }
    ]
  }
},
};

export function withEditorialPhotos(post: BlogPost): BlogPost {
  if (post.slug === "dtspp-2-ai-solutions-hong-kong-sme" && post.content.includes("到而家仍未公布") && !post.content.includes("/blog/dtspp-2-25000-sme-ai-cybersecurity-funding/")) {
    post = { ...post, updatedAt: "2026-12-14",
      excerpt: "本文記錄 12 月 7 日的籌備情況。12 月 11 日政府公布資助上限為 HK$25,000，文首附最新申請安排及試算。",
      content: '<p><strong>2026 年 12 月 14 日更新</strong>　政府已公布每家資助上限及首批安排。請先閱讀<a href="/blog/dtspp-2-25000-sme-ai-cybersecurity-funding/">DTSPP 2.0 最新申請資格及資助試算</a>。以下保留 12 月 7 日的原文，供查閱當時的政策背景。</p>' + post.content };
  }
  const feature = articleEditorial[post.slug];
  if (!feature?.figures) return post;
  let content = post.content;
  for (const { heading, src, alt, caption } of feature.figures) {
    if (content.includes(src)) continue;
    // Keep figures attached to their own section even if the CMS reorders it.
    content = content.replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, (tag, title: string) =>
      title.trim() !== heading ? tag : tag + `
        <figure class="blog-figure my-10">
          <img src="${src}" width="960" height="540" loading="lazy" decoding="async" alt="${alt}" />
          <figcaption>${caption}</figcaption>
        </figure>`
    );
  }
  return { ...post, image: feature.cover, content };
}
