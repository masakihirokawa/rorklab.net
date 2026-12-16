"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo の npm の next は 59.0.2、latest は 58.1.4 になりました",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り14日、アプリ内 AI 機能の月額の見直しを",
    "STATUS — expo-router と組むと expo-status-bar が効かない、という報告が出ています",
    "GO — 実機での確認は、Expo Go と開発ビルドで更新の見え方が違う点を先に押さえると迷いません",
    "MAX — Rork Max を検討するなら、契約前に作りたいアプリに要る機能を書き出すと選びやすくなります",
    "APPLE — Apple Developer を個人と法人のどちらで登録するかは、ストアに出す名前を先に決めると選べます",
  ],
  en: [
    "EXPO59 — On npm, Expo's next tag is now 59.0.2 and latest is 58.1.4",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 14 days left to recheck in-app AI costs",
    "STATUS — Developers report expo-status-bar having no effect alongside expo-router",
    "GO — Testing on a device? Know how Expo Go and dev builds show updates differently before you start",
    "MAX — Considering Rork Max? List the features your app needs before you subscribe",
    "APPLE — Enrolling in Apple Developer as an individual or an organization? Decide your store name first",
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
