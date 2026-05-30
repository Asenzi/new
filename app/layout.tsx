import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Script from "next/script";
import { WebsiteSchema, OrganizationSchema } from "@/components/seo/StructuredData";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: "AI Daily Hub - AI 资讯日报平台",
    template: "%s | AI Daily Hub",
  },
  description: "专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站。每日精选全球 AI 热点，追踪 OpenAI、Anthropic、Google、Meta 等公司最新动态。",
  keywords: ["AI", "人工智能", "AI资讯", "AI日报", "AI工具", "AI模型", "ChatGPT", "Claude", "Gemini", "大模型", "机器学习", "深度学习"],
  authors: [{ name: "AI Daily Hub" }],
  creator: "AI Daily Hub",
  publisher: "AI Daily Hub",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: "AI Daily Hub - AI 资讯日报平台",
    description: "专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站",
    siteName: "AI Daily Hub",
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'AI Daily Hub',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Daily Hub - AI 资讯日报平台",
    description: "专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站",
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return (
    <html lang="zh-CN" className="dark">
      <head>
        {adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <WebsiteSchema
          name="AI Daily Hub"
          url={siteUrl}
          description="专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站"
        />
        <OrganizationSchema
          name="AI Daily Hub"
          url={siteUrl}
          description="专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站"
        />
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
