import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getArticle, getArticles, getArticleContent, getAllArticleSlugs, CATEGORIES, getTagCounts, toIsoJst } from "@/lib/content";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { seoTitleFor, seoDescription } from "@/lib/seo-text";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { RelatedArticles } from "@/components/ui/RelatedArticles";
import { TableOfContents } from "@/components/ui/TableOfContents";
import { PremiumPaywall } from "@/components/ui/PremiumPaywall";
import { MembershipCTA } from "@/components/ui/MembershipCTA";
import { MembershipStickyBar } from "@/components/ui/MembershipStickyBar";
import { TipCTA } from "@/components/ui/TipCTA";
import { SingleArticleCTA } from "@/components/ui/SingleArticleCTA";
import { ArticlePurchaseThankYou } from "@/components/ui/ArticlePurchaseThankYou";
import { getPremiumAccess, getArticleAccess } from "@/lib/premium";
import { articleOgImage, articleOgImageType } from "@/lib/og";

interface Props {
  params: Promise<{ locale: string; category: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category, slug } = await params;
  const article = getArticle(locale, category, slug);

  if (!article) return {};

  const prefix = locale === "ja" ? "" : `/${locale}`;
  const url = `https://rorklab.net${prefix}/articles/${category}/${slug}`;

  return {
    title: seoTitleFor(article.meta.title, locale, getArticles(locale).map((a) => a.title)),
    description: seoDescription(article.meta.description, locale),
    keywords: article.meta.tags,
    ...(article.meta.noindex ? { robots: { googleBot: { index: false, follow: true } } } : {}),
    openGraph: {
      title: article.meta.title,
      description: article.meta.description,
      url,
      type: "article",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      alternateLocale: locale === "ja" ? "en_US" : "ja_JP",
      siteName: "Rork Lab",
      publishedTime: toIsoJst(article.meta.date),
      modifiedTime: toIsoJst(article.meta.updated || article.meta.date),
      authors: [article.meta.author],
      tags: article.meta.tags,
      images: [{ url: articleOgImage(locale, category, slug), width: 1200, height: 630, alt: article.meta.title, type: articleOgImageType(articleOgImage(locale, category, slug)) }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.meta.title,
      description: article.meta.description,
      images: [{ url: articleOgImage(locale, category, slug), alt: article.meta.title }],
    },
    alternates: {
      canonical: url,
      languages: {
        ja: `https://rorklab.net/articles/${category}/${slug}`,
        en: `https://rorklab.net/en/articles/${category}/${slug}`,
        "x-default": `https://rorklab.net/en/articles/${category}/${slug}`,
      },
    },
  };
}

export async function generateStaticParams() {
  const locales = ["ja", "en"];
  const params: { locale: string; category: string; slug: string }[] = [];

  for (const locale of locales) {
    const slugs = getAllArticleSlugs(locale);
    for (const { category, slug } of slugs) {
      params.push({ locale, category, slug });
    }
  }

  return params;
}

const LEVEL_LABELS: Record<string, Record<string, string>> = {
  ja: { beginner: "初級", intermediate: "中級", advanced: "上級" },
  en: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
};

const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  ja: {
    "rork-basics": "Rork入門",
    "rork-dev": "開発ツール",
    "rork-ai": "AIモデル",
    "rork-business": "ビジネス",
    "app-dev": "アプリ開発",
  },
  en: {
    "rork-basics": "Getting Started",
    "rork-dev": "Dev Tools",
    "rork-ai": "AI Models",
    "rork-business": "Business",
    "app-dev": "App Dev",
  },
};


// Extract headings from compiled HTML for SSR-safe TableOfContents (no CLS)
function extractTocItems(html: string): { id: string; text: string; level: number }[] {
  const items: { id: string; text: string; level: number }[] = [];
  const regex = /<h([23])([^>]*)>([\s\S]*?)<\/h[23]>/gi;
  let i = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const attrs = match[2];
    const idMatch = attrs.match(/\bid="([^"]*)"/);
    items.push({
      id: idMatch ? idMatch[1] : `section-${i}`,
      text: match[3].replace(/<[^>]+>/g, "").trim(),
      level: parseInt(match[1]),
    });
    i++;
  }
  return items;
}

// Add id="section-N" to <h2>/<h3> tags for SSR anchor links (Google Passage Ranking)
function addHeadingIds(html: string): string {
  let i = 0;
  return html.replace(/<h([23])([^>]*)>/gi, (_match: string, level: string, attrs: string) => {
    if (/\bid=/.test(attrs)) return _match;
    return `<h${level}${attrs} id="section-${i++}">`;
  });
}
export default async function ArticlePage({ params }: Props) {
  const { locale, category, slug } = await params;
  const LOCALE_PREFIX = locale === "ja" ? "" : `/${locale}`;
  const tagCounts = getTagCounts(locale);
  const article = getArticle(locale, category, slug);

  if (!article) {
    // カテゴリ違いの URL（旧カテゴリ・Google の推測 URL）は正しいカテゴリへ恒久移転（2026-09-07・#124）
    const moved = getArticles(locale).find((a) => a.slug === slug);
    if (moved && moved.category !== category) {
      permanentRedirect(`${locale === "ja" ? "" : `/${locale}`}/articles/${moved.category}/${slug}`);
    }
    notFound();
  }

  const content = addHeadingIds(await getArticleContent(locale, category, slug));

  const catInfo = CATEGORIES.find((c) => c.id === category);
  const prefix = locale === "ja" ? "" : `/${locale}`;

  const premiumAccess = await getPremiumAccess();
  const canViewPremium = !!premiumAccess;
  const canViewArticle = canViewPremium || await getArticleAccess(slug);
  // Cut preview at roughly 50% of H2 sections (min 2 sections shown).
  // This prevents full-article exposure while conveying enough value.
  const previewContent = (() => {
    const h2s = Array.from(content.matchAll(/<h2[\s>]/g));
    const cutIdx = h2s.length >= 4
      ? 2   // ≥4 H2s → cut at halfway
      : h2s.length >= 2
      ? 1                            // 2-3 H2s → show only first section (GSC recovery)
      : 1;
    return (h2s[cutIdx]?.index !== undefined)
      ? content.slice(0, h2s[cutIdx].index)
      : content.slice(0, Math.floor(content.length / 4));
  })();

  const articleUrl = `https://rorklab.net${prefix}/articles/${category}/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.meta.title,
    description: article.meta.description,
    author: { "@type": "Person", "@id": "https://rorklab.net/about#person", name: "Masaki Hirokawa", url: `https://rorklab.net${prefix}/about`, sameAs: ["https://dolice.net"] },
    datePublished: toIsoJst(article.meta.date),
    dateModified: toIsoJst(article.meta.updated || article.meta.date),
    publisher: { "@type": "Organization", name: "Rork Lab", url: "https://rorklab.net", logo: { "@type": "ImageObject", url: "https://rorklab.net/icon-512.png" } },
    url: articleUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    image: [articleOgImage(locale, category, slug)],
    inLanguage: locale === "ja" ? "ja" : "en",
    keywords: article.meta.tags.join(", "),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-content h2", ".article-content p:first-of-type"],
    },
    // Google Flexible Sampling: declare paywalled content properly
    // https://developers.google.com/search/docs/appearance/structured-data/paywalled-content
    // Google Flexible Sampling: full content in HTML, hidden via CSS for non-members
    // https://developers.google.com/search/docs/appearance/structured-data/paywalled-content
    ...(article.meta.premium ? {
      isAccessibleForFree: false,
      hasPart: {
        "@type": "WebPageElement",
        isAccessibleForFree: false,
        cssSelector: ".paywall-hidden-content",
      },
    } : {
      isAccessibleForFree: true,
    }),
  };

  // BreadcrumbList for AI crawlers & Google rich results
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `https://rorklab.net${prefix || "/"}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: CATEGORY_LABELS[locale]?.[category] || category,
        item: `https://rorklab.net${prefix}/articles/${category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.meta.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
    />
    <article style={{ maxWidth: 740, margin: "0 auto", padding: "40px 24px 120px" }}>
      <div className="read-progress" aria-hidden="true" />
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
        <a
          href={`/${locale === "ja" ? "" : locale + "/"}articles`}
          style={{
            fontSize: 12,
            color: "var(--text-dim)",
            textDecoration: "none",
            fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
            letterSpacing: "0.06em",
          }}
        >
          {locale === "ja" ? "記事一覧" : "Articles"}
        </a>
        <span style={{ fontSize: 12, color: "var(--text-faint)" }}>/</span>
        <span
          style={{
            fontSize: 12,
            color: catInfo?.color || "var(--text-dim)",
            fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
            letterSpacing: "0.06em",
          }}
        >
          {CATEGORY_LABELS[locale]?.[category] || category}
        </span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 12,
              color: catInfo?.color || "var(--text-muted)",
              fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
              letterSpacing: "0.06em",
            }}
          >
            {catInfo?.icon} {CATEGORY_LABELS[locale]?.[category] || category}
          </span>
          <span style={{ fontSize: 11, color: "var(--text-faint)" }}>/</span>
          <time
            dateTime={toIsoJst(article.meta.date)}
            style={{ fontSize: 12, color: "var(--text-faint)", fontFamily: "var(--font-dm-mono), 'DM Mono', monospace" }}
          >
            {article.meta.date?.split("T")[0]}
          </time>
          {/* 2026-12-24: 加筆日を本文にも出し、JSON-LD の dateModified と一致させる */}
          {article.meta.updated && article.meta.updated.split("T")[0] !== article.meta.date?.split("T")[0] ? (
            <time
              dateTime={toIsoJst(article.meta.updated)}
              style={{ fontSize: 12, color: "var(--text-faint)", fontFamily: "var(--font-dm-mono), 'DM Mono', monospace" }}
            >
              {locale === "ja" ? "更新 " : "Updated "}
              {article.meta.updated.split("T")[0]}
            </time>
          ) : null}
          <LevelBadge
            level={article.meta.level}
            label={LEVEL_LABELS[locale]?.[article.meta.level] || article.meta.level}
          />
        </div>

        <h1
          style={{
            fontSize: "clamp(24px, 5vw, 36px)",
            fontWeight: 700,
            color: "var(--text-primary)",
            lineHeight: 1.4,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          {article.meta.title}
        </h1>

        <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.7 }}>
          {article.meta.description}
        </p>

        {article.meta.tags.length > 0 && (
          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            {article.meta.tags.map((tag) => {
              const count = tagCounts.get(tag) || 0;
              // 2 本以下のタグはリンクしない（noindex のタグページへクロールが散るため・2026-10-02 に 2→3）
              if (count < 3) {
                return (
                  <span key={tag} style={{ fontSize: 11, padding: "2px 10px", borderRadius: 3, border: "1px solid var(--border-subtle)", color: "var(--text-dim)", fontFamily: "var(--font-dm-mono), 'DM Mono', monospace" }}>
                    {tag}
                  </span>
                );
              }
              return (
                <a
                  key={tag}
                  href={`${LOCALE_PREFIX}/tag/${encodeURIComponent(tag)}`}
                  style={{
                    fontSize: 11,
                    padding: "2px 10px",
                    borderRadius: 3,
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-dim)",
                    fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  {tag}
                  {count > 1 && (
                    <sup style={{ fontSize: 9, marginLeft: 3, color: "var(--text-faint)" }}>
                      {count}
                    </sup>
                  )}
                </a>
              );
            })}
          </div>
        )}
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-subtle)", marginBottom: 40 }} />

      {/* Table of Contents */}
      <TableOfContents locale={locale} initialItems={extractTocItems(content)} />

      {/* Premium badge */}
      {article.meta.premium && (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 4, border: "1px solid var(--border-subtle)", fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-dm-mono), 'DM Mono', monospace", marginBottom: 24 }}>
          ✦ {locale === "ja" ? "プレミアム記事" : "Premium Article"}
        </div>
      )}

      {/* Article purchase thank-you banner (shown after redirect from Stripe) */}
      {article.meta.premium && canViewArticle && !canViewPremium && (
        <ArticlePurchaseThankYou locale={locale} />
      )}

      {/* Article Content with paywall */}
      {article.meta.premium && !canViewArticle ? (
        <>
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: previewContent }}
          />
          <PremiumPaywall locale={locale} highlights={article.meta.highlights} />
          <SingleArticleCTA locale={locale} slug={slug} category={category} />
          {/* Flexible Sampling: hidden content for Googlebot */}
          <div
            className="paywall-hidden-content"
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: content.slice(previewContent.length) }}
          />
        </>
      ) : (
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {/* Share Buttons */}
      <ShareButtons
        title={article.meta.title}
        url={`https://rorklab.net${prefix}/articles/${category}/${slug}`}
        tags={article.meta.tags}
        siteName="RorkLab"
      />

      {/* Membership CTA — shown only for non-members on free articles */}
      {!canViewPremium && (
        <MembershipCTA locale={locale} />
      )}

      {/* Membership sticky bar — 無料記事・非会員・デスクトップのみ（全画面を覆わない） */}
      {!canViewPremium && !article.meta.premium && (
        <MembershipStickyBar locale={locale} siteName="Rork Lab" />
      )}

      {/* Tip CTA — shown on free articles for all readers */}
      {(!article.meta.premium || canViewArticle) && <TipCTA locale={locale} />}

      {/* Related Articles */}
      <RelatedArticles
        locale={locale}
        currentSlug={slug}
        currentCategory={category}
        currentTags={article.meta.tags}
      />

    </article>
    </>
  );
}
