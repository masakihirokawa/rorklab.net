"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NEW — 機種変更でお気に入りが消えるアプリに、一行の文字で運ぶ引っ越し機能を足す方法をまとめました。アカウントは要りません",
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "CACHE — Gemini 4 のキャッシュ書き込みは 1/12 から基本単価の1.25倍に。残り11日です。アプリ内 AI の月額の見直しを",
    "SQLITE — expo-sqlite の Web 版で2つの DB を同時に開くと、同じファイルに書き込まれる、という報告が出ています",
    "REVIEW — Rork の審査チェックは、iOS アプリを5つの観点で見てくれます。有料プランが必要で、承認を約束するものではありません",
    "LOCALES — iPhone 用の許可の説明文が Android にも入り、30分後にビルドが失敗した記録。言語ファイルは ios と android に分けておくと安心です",
  ],
  en: [
    "NEW — Favorites lost on a new phone? How to add a move feature that carries them in one line of text, no account needed",
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "CACHE — Gemini 4 cache writes go to 1.25x the base input rate on 1/12, 11 days from now. Recheck your in-app AI costs",
    "SQLITE — Open two expo-sqlite databases at once on the web and both can end up writing to the same file, a user reports",
    "REVIEW — Rork's AI App Store Reviewer checks your iOS app in five areas. It needs a paid plan and doesn't promise approval",
    "LOCALES — An iPhone permission text leaked into Android and failed a build after 30 minutes. Split locale files into ios and android",
  ]
};

export function NewsTicker() {
  const locale = useLocale();
  const items = NEWS_ITEMS[locale] || NEWS_ITEMS.en;
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        position: "fixed",
        top: 64,
        left: 0,
        width: "100%",
        zIndex: 99,
        height: 35,
        background: "color-mix(in srgb, var(--accent-coral) 4%, var(--bg-primary))", // 2026-10-09: 不透明に（固定バーの下を流れる本文が透けて重なっていた）
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 2,
      }}
    >
      <div
        className="animate-ticker"
        style={{
          display: "flex",
          gap: 60,
          whiteSpace: "nowrap",
        }}
      >
        {doubled.map((text, i) => (
          <span
            key={i}
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
              letterSpacing: "0.03em",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ color: "var(--accent-coral)", fontSize: 8 }}>●</span>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
