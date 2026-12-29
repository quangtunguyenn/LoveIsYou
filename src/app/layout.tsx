import type { Metadata, Viewport } from "next";
import { Lobster, Mulish } from "next/font/google";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { host, site } from "@/data/site";
import "./globals.css";

// Lobster: font viết tay có đủ dấu tiếng Việt gần với nét chữ trong logo nhất. Mulish: tròn, thoáng, dễ đọc.
const script = Lobster({ weight: "400", subsets: ["latin", "vietnamese"], variable: "--font-lobster" });
const sans = Mulish({ subsets: ["latin", "vietnamese"], variable: "--font-mulish" });

const title = `${site.name} | Rèm cầu vồng, rèm tự động, rèm mái che tại Hà Nội`;

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Phòng khách với rèm do Love is You thi công" }] },
};
export const viewport: Viewport = { themeColor: "#fbf6ee" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: site.name,
  description: site.description,
  telephone: site.phone,
  url: host,
  image: `${host}/images/og.jpg`,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: "Hai Bà Trưng", addressRegion: "Hà Nội", addressCountry: "VN" },
  hasMap: site.maps,
  sameAs: [site.facebook],
};

/**
 * Khách mở trang mới từ đầu: chỉ dàn phần nhìn thấy trước (luật html[data-part] trong globals.css) cho nhanh.
 * Tải lại, bấm Back hoặc link có sẵn #muc thì dàn đủ ngay để về đúng chỗ. Chạm vào trang cũng dàn đủ ngay.
 */
const firstPaint = `(function(){var n=performance.getEntriesByType("navigation")[0],d=document.documentElement;if(location.hash||!n||n.type!=="navigate")return;d.dataset.part="";["pointerdown","touchstart","keydown","wheel","scroll"].forEach(function(e){addEventListener(e,function(){delete d.dataset.part},{once:true,passive:true,capture:true})})})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${script.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: firstPaint }} />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
