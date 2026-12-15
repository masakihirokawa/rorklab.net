"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "RN0891 — React Native v0.89.1 で、iOS の ScrollView が最初の描画からセーフエリアの余白を当てるようになりました",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り15日、アプリ内 AI 機能の月額の見直しを",
    "XCODE27 — SDK 59 の空プロジェクトで Xcode 27 のアーカイブが黙って止まる、という報告が出ています",
    "MAX — Rork Max を検討するなら、契約前に作りたいアプリに要る機能を書き出すと選びやすくなります",
    "APPLE — Apple Developer を個人と法人のどちらで登録するかは、ストアに出す名前を先に決めると選べます",
    "COMPANION — 実機で確かめるときは、Companion と端末を同じネットワークに置くところから始めます",
  ],
  en: [
    "RN0891 — React Native v0.89.1 applies iOS ScrollView safe-area padding from the very first frame",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 15 days left to recheck in-app AI costs",
    "XCODE27 — Developers report Xcode 27 archives silently stalling on a blank SDK 59 project",
    "MAX — Considering Rork Max? List the features your app needs before you subscribe",
    "APPLE — Enrolling in Apple Developer as an individual or an organization? Decide your store name first",
    "COMPANION — Testing on a device? Start by putting Companion and the device on the same network",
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
