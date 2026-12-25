import { notFound } from "next/navigation";
import { getArticlesByCategory, CATEGORIES } from "@/lib/content";
import { buildHubPicks } from "@/lib/hub";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ArticlePagination } from "@/components/ui/ArticlePagination";
import type { Metadata } from "next";
import { siteOgImage } from "@/lib/og";

interface Props {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<{ page?: string }>;
}

const CATEGORY_PER_PAGE = 40;

const LEVEL_LABELS: Record<string, Record<string, string>> = {
  ja: { beginner: "初級", intermediate: "中級", advanced: "上級", "intermediate-advanced": "中〜上級" },
  en: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", "intermediate-advanced": "Int-Adv" },
};

const CATEGORY_NAMES: Record<string, Record<string, string>> = {
  "rork-basics": { ja: "Rork 入門", en: "Getting Started" },
  "rork-dev": { ja: "開発ツール", en: "Dev Tools" },
  "rork-ai": { ja: "AI モデル", en: "AI Models" },
  "rork-business": { ja: "ビジネス", en: "Business" },
  "app-dev": { ja: "アプリ開発", en: "App Dev" },
};

// 検索結果に出す <title>（h1 とパンくずは CATEGORY_NAMES のまま）。カテゴリ一覧が「rork」「rork ai」で表示されているのに
// 題名が「Getting Started | Rork Lab」で中身が伝わらず、表示 393 回でクリック 0 だった（2026-12-25・GSC 28 日）。
const CATEGORY_SEO_TITLE: Record<string, Record<string, string>> = {
  "rork-basics": { ja: "Rork 入門 — 始め方・料金・最初のアプリ", en: "Rork for Beginners: What It Is, Pricing, First Apps" },
  "rork-dev": { ja: "Rork 開発ツール — React Native / Expo の実装とエラー対処", en: "Rork Dev Tools: React Native and Expo Fixes" },
  "rork-ai": { ja: "Rork の AI モデル — レビュー・機能・連携", en: "Rork AI Models: Reviews, Capabilities, Integrations" },
  "rork-business": { ja: "Rork アプリのビジネス — 公開・収益化・料金", en: "Rork App Business: Publishing, Monetization, Pricing" },
  "app-dev": { ja: "アプリ開発 — React Native / Expo の設計と運用", en: "Mobile App Development with React Native and Expo" },
};

const CATEGORY_DESC: Record<string, Record<string, string>> = {
  "rork-basics": {
    ja: "RorkとRork Maxの始め方、プロンプトの基本的な書き方、Todoアプリや家計簿などの初心者向けチュートリアル、他のノーコードツールとの比較まで、AIでのアプリ開発をこれから始める方に向けた入門記事を集めています。",
    en: "Getting-started guides, prompt-writing basics, beginner tutorials, and comparisons with other no-code tools for anyone new to building apps with Rork.",
  },
  "rork-dev": {
    ja: "React NativeとExpoの実装テクニック、ビルドエラーやクラッシュのトラブルシューティング、認証・通知・課金などのAPI連携まで、Rorkで生成したコードを本番品質へ育てるための開発者向けの実践記事を集めています。",
    en: "React Native and Expo techniques, build-error and crash troubleshooting, and API integrations that help you take Rork-generated code to production quality.",
  },
  "rork-ai": {
    ja: "GeminiやClaude、GPTといったAIモデルの統合手順、プロンプト設計の実践、AIアプリビルダーの比較レビューまで、RorkのAI機能を深く使いこなすための記事をまとめています。ストリーミング応答や音声機能の実装例も扱います。",
    en: "Hands-on guides for integrating Gemini, Claude, and GPT into Rork apps, along with prompt design techniques and in-depth AI app builder comparisons.",
  },
  "rork-business": {
    ja: "App StoreとGoogle Playへの公開手順、審査リジェクト対策、AdMob広告やサブスクリプションによる収益化、料金プランの選び方まで、Rorkで作ったアプリをビジネスとして育てるための実務記事を集めています。",
    en: "Publishing to the App Store and Google Play, fixing review rejections, and growing revenue with ads, subscriptions, and smart pricing strategy.",
  },
  "app-dev": {
    ja: "React NativeとExpoを軸にしたアプリ設計の考え方、ストア用スクリーンショットなどの素材制作、パフォーマンス改善、リリース後の運用まで、個人開発でモバイルアプリを作り届けるための実践的な記事をまとめています。",
    en: "Mobile architecture with React Native and Expo, store asset production, performance tuning, and post-launch operations for indie developers shipping apps.",
  },
};

async function baseCategoryMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale, category } = await params;
  const catName = CATEGORY_NAMES[category]?.[locale] || category;
  const catDesc = CATEGORY_DESC[category]?.[locale] || "";
  const isJa = locale === "ja";

  return {
    title: CATEGORY_SEO_TITLE[category]?.[locale] || catName,
    description: catDesc,
    openGraph: {
      title: CATEGORY_SEO_TITLE[category]?.[locale] || catName,
      description: catDesc,
      images: [{ url: siteOgImage(locale), width: 1200, height: 630, alt: "Rork Lab", type: "image/png" }],
    },
    alternates: {
      canonical: locale === "ja" ? `https://rorklab.net/articles/${category}` : `https://rorklab.net/en/articles/${category}`,
      languages: {
        ja: `https://rorklab.net/articles/${category}`,
        en: `https://rorklab.net/en/articles/${category}`,
        "x-default": `https://rorklab.net/en/articles/${category}`,
      },
    },
  };
}

// 2 ページ目以降は自己 canonical + noindex,follow（一覧が数百件になり HTML が 1.5MB に達していたため 40 件ずつに分割・2026-10-14）
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const meta = await baseCategoryMetadata({ params });
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page || "1", 10) || 1);
  if (page > 1) {
    const base = String(meta.alternates?.canonical || "");
    meta.alternates = { canonical: `${base}?page=${page}` };
    meta.robots = { index: false, follow: true };
  }
  return meta;
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale, category } = await params;

  const validCategories: string[] = CATEGORIES.map((c) => c.id);
  if (!validCategories.includes(category)) {
    notFound();
  }

  const allArticles = getArticlesByCategory(locale, category);
  const sp = await searchParams;
  const totalPages = Math.max(1, Math.ceil(allArticles.length / CATEGORY_PER_PAGE));
  const currentPage = Math.max(1, parseInt(sp.page || "1", 10) || 1);
  if (currentPage > totalPages) notFound(); // 範囲外の ?page= は 404
  const articles = allArticles.slice((currentPage - 1) * CATEGORY_PER_PAGE, currentPage * CATEGORY_PER_PAGE);
  const cat = CATEGORIES.find((c) => c.id === category);
  const catName = CATEGORY_NAMES[category]?.[locale] || category;
  const catDesc = CATEGORY_DESC[category]?.[locale] || "";
  // カテゴリ一覧の構造化データ（2026-11-01）: CollectionPage＋パンくず。2 ページ目以降（noindex）には出さない
  const siteBase = locale === "ja" ? "https://rorklab.net" : "https://rorklab.net/en";
  // 「まず読む記事」（1 ページ目のみ・2026-12-25）と、一覧の ItemList（検索に出している記事だけ）
  const hubPicks = currentPage === 1 ? buildHubPicks(locale, category, allArticles) : [];
  const catLd = currentPage === 1 ? [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: catName,
      description: catDesc,
      url: `${siteBase}/articles/${category}`,
      inLanguage: locale === "ja" ? "ja" : "en",
      isPartOf: { "@type": "WebSite", name: "Rork Lab", url: "https://rorklab.net" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: articles.filter((a) => !a.noindex).slice(0, 20).map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.title,
          url: `${siteBase}/articles/${a.category}/${a.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteBase },
        { "@type": "ListItem", position: 2, name: locale === "ja" ? "記事一覧" : "Articles", item: `${siteBase}/articles` },
        { "@type": "ListItem", position: 3, name: catName, item: `${siteBase}/articles/${category}` },
      ],
    },
  ] : [];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 120px" }}>
      {catLd.map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      {/* Header */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 20, height: 1, background: `color-mix(in srgb, ${cat?.color || "var(--accent-coral)"} 40%, transparent)` }} />
          <span style={{ fontFamily: "var(--font-dm-mono), 'DM Mono', monospace", fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.15em" }}>
            {cat?.icon} {catName}
          </span>
        </div>
        <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 300, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: 8 }}>
          {catName}
        </h1>
        <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>
          {catDesc}
        </p>
      </div>

      {hubPicks.length > 0 && (
        <nav className="hub-picks" aria-label={locale === "ja" ? "まず読む記事" : "Start here"}>
          <h2 className="hub-picks-h">{locale === "ja" ? "まず読む記事" : "Start here"}</h2>
          <ul>
            {hubPicks.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Articles List */}
      {articles.length === 0 ? (
        <p style={{ color: "var(--text-dim)", fontSize: 15 }}>
          {locale === "ja" ? "このカテゴリの記事はまだありません。" : "No articles in this category yet."}
        </p>
      ) : (
        <div>
          {articles.map((article) => (
            <a
              key={article.slug}
              href={`/${locale === "ja" ? "" : locale + "/"}articles/${article.category}/${article.slug}`}
              className="ar"
              style={{ borderBottom: "1px solid var(--border-subtle)" }}
            >
              <div className="ar-meta">
                <span className="ar-sep mono">
                  {article.date?.split("T")[0]}
                </span>
                <LevelBadge
                  level={article.level}
                  label={LEVEL_LABELS[locale]?.[article.level] || article.level}
                />
              </div>
              <h3 className="ar-title">
                {article.title}
              </h3>
              <p className="ar-desc">
                {article.description}
              </p>
            </a>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <ArticlePagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={`/${locale === "ja" ? "" : locale + "/"}articles/${category}`}
          locale={locale}
        />
      )}

      {/* Back link */}
      <div style={{ marginTop: 40 }}>
        <a
          href={`/${locale === "ja" ? "" : locale + "/"}articles`}
          style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none", fontFamily: "var(--font-dm-mono), 'DM Mono', monospace", letterSpacing: "0.04em" }}
        >
          ← {locale === "ja" ? "すべての記事" : "All Articles"}
        </a>
      </div>
    </div>
  );
}
