import type { Metadata } from "next";
import ContactContent from "./ContactContent";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/contact.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Contact Us 聯絡我們｜同我哋傾吓你嘅項目",
};

export const metadata: Metadata = {
  title: "聯絡我們｜提交你的項目需求",
  description: "填寫服務類別、項目需求、預算區間及預計開始時間，我們會按經驗安排合適同事跟進。WhatsApp +852 9586 1027，電郵 info@adwire.com.hk。",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    url: "https://adwire.com.hk/contact/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    title: "聯絡我們｜提交你的項目需求",
    description: "提交服務類別、項目需求、預算區間及預計開始時間，我們會安排合適同事跟進。",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "聯絡我們｜提交你的項目需求",
    description: "提交服務類別、項目需求、預算區間及預計開始時間，我們會安排合適同事跟進。",
    images: [SHARE_IMAGE.url],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
