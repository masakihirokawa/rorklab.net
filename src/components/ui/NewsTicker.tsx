"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "ASTRA — Rork に GPT-6.3 Astra（1M コンテキスト）が加わりました。1回あたり GPT-6.2 Sol の約4倍のクレジットです",
    "SEO — サイトのあるプロジェクトで、無料の SEO 監査を More > SEO から走らせられます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り17日、アプリ内 AI 機能の月額を見直しを",
    "FOCUS — expo-router 58.1 から、保護された画面に戻ると useFocusEffect が走らない、という報告が出ています",
    "SDK — SDK の更新は、受け入れる日と見送る日を先に決めておくと年末も慌てません",
    "SWIFT — Swift Student Challenge 2027 は 2/8〜2/28 に応募を受け付けます",
  ],
  en: [
    "ASTRA — Rork adds GPT-6.3 Astra with a 1M context. Each message costs about 4x the credits of GPT-6.2 Sol",
    "SEO — Projects with a website can now run a free SEO audit from More > SEO",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 17 days left to recheck in-app AI costs",
    "FOCUS — Developers report useFocusEffect not firing on protected-route fallback screens since expo-router 58.1",
    "SDK — Decide in advance when you take an SDK upgrade and when you skip one, and year-end gets calmer",
    "SWIFT — The Swift Student Challenge 2027 is open for submissions 2/8–2/28",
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
