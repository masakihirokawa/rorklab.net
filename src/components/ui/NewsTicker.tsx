"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo の npm は next が 59.0.7、latest が 58.1.5 です。SDK 59 はまだ beta です",
    "MCP — Claude や ChatGPT に rork.com/mcp をつなぐと、ストア審査で気をつける規約を確かめられます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り6日、アプリ内 AI 機能の月額の見直しを",
    "DEVICE — 一部の Android 12 端末で、expo-device を入れたアプリが起動直後に落ちる、という報告が出ています",
    "DUO — iPhone Duo は閉じた画面の縦が短めです。下のほうのボタンが押せるか、早めに確かめておくと安心です",
    "NEW — 新着：入れ直した購入者に「復元」を押させない起動処理を StoreKit 2 で作る",
  ],
  en: [
    "EXPO59 — On npm, Expo next is now 59.0.7 while latest stays at 58.1.5. SDK 59 is still in beta",
    "MCP — Connect rork.com/mcp to Claude or ChatGPT to check which store review rules apply to your app",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 6 days left to recheck in-app AI costs",
    "DEVICE — A developer reports apps using expo-device crashing at launch on some Android 12 phones",
    "DUO — iPhone Duo's closed screen is short. Check early that buttons near the bottom can still be tapped",
    "NEW — New: Paying users shouldn't need the Restore button after a reinstall",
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
