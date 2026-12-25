"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。新規の iOS プロジェクトは SwiftPM が既定になります",
    "MCP — Claude や ChatGPT に rork.com/mcp をつなぐと、ストア審査で気をつける規約を確かめられます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り5日、アプリ内 AI 機能の月額の見直しを",
    "UPLOAD — Expo の fetch で写真を送ると FormDataPart のエラーで止まる、という報告。File で渡すと通るそうです",
    "NEW — 新着：1月から Gemini 3.8 Flash の単価は2倍。同じ上限額だと月の半ばで止まります",
    "APPLE — Apple に個人で登録すると、ストアの販売者名は本名になります。法人は D-U-N-S 番号が必要です",
  ],
  en: [
    "EXPO59 — Expo plans to ship SDK 59 stable in early January, with SwiftPM as the default for new iOS projects",
    "MCP — Connect rork.com/mcp to Claude or ChatGPT to check which store review rules apply to your app",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 5 days left to recheck in-app AI costs",
    "UPLOAD — Photo uploads failing with a FormDataPart error in Expo's fetch? A developer reports that passing a File fixes it",
    "NEW — New: Gemini 3.8 Flash doubles in price in January, so the same spend cap runs out mid-month",
    "APPLE — Enroll with Apple as an individual and your legal name is the seller name. Organizations need a D-U-N-S Number",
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
