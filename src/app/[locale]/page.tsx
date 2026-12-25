import type { Metadata } from "next";
import { getArticles } from "@/lib/content";
import HomeClient from "./HomeClient";
import { siteOgImage } from "@/lib/og";

interface Props {
  params: Promise<{ locale: string }>;
}

const META: Record<string, { title: string; description: string }> = {
  ja: {
    title: "Rork Lab — Rork Max 日本語ナレッジベース",
    description:
      "Rork と Rork Max の初心者から上級者までを対象にした日本語ナレッジベースです。基本機能の使い方、React Native や Expo との開発ツール連携、Gemini・Claude などの AI 統合、App Store 公開と収益化まで、実践的な記事を日々更新しています。",
  },
  en: {
    title: "Rork Lab — Independent Guides to Rork and Rork Max",
    description:
      "Independent guides to Rork and Rork Max, the AI mobile app builder: pricing notes, hands-on reviews, Expo and React Native fixes, and App Store publishing.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = META[locale] || META.en;
  const prefix = locale === "ja" ? "" : `/${locale}`;
  const url = `https://rorklab.net${prefix}`;

  return {
    title: { absolute: m.title },
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      type: "website",
      siteName: "Rork Lab",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      images: [{ url: siteOgImage(locale), width: 1200, height: 630, alt: "Rork Lab", type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      images: [{ url: siteOgImage(locale), alt: "Rork Lab" }],
    },
    alternates: {
      canonical: url,
      languages: {
        ja: "https://rorklab.net",
        en: "https://rorklab.net/en",
        "x-default": "https://rorklab.net/en",
      },
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  // トップで本文まで描画するのは最新 10 本だけ。残りは件数にしか使わないので、メタは載せず件数（全体・カテゴリ別）だけを渡す。
  // 全記事メタを RSC ペイロードに載せていた実装（約 310KB）を解消（2026-10-15）。
  const all = getArticles(locale);
  const articles = all.slice(0, 10);
  const counts: { total: number; byCategory: Record<string, number> } = { total: all.length, byCategory: {} };
  for (const a of all) counts.byCategory[a.category] = (counts.byCategory[a.category] || 0) + 1;

  const prefix = locale === "ja" ? "" : `/${locale}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Rork Lab",
    alternateName: ["RorkLab", "rorklab.net"],
    url: `https://rorklab.net${prefix}`,
    description: META[locale]?.description || META.en.description,
    inLanguage: locale === "ja" ? "ja" : "en",
    publisher: {
      "@type": "Organization",
      name: "Rork Lab",
      url: "https://rorklab.net",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient articles={articles} counts={counts} locale={locale} />
    </>
  );
}
