"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "YEARLY — Rork の有料プランは年払いを選べます。料金は約10か月分、クレジットはこれまでどおり毎月の補充です",
    "STUDENT — Swift Student Challenge 2027 の受付は 2/8 から 2/28 まで。開始まで残り43日です",
    "REVIEW — 購読つきのアプリが、ストアの説明文に利用規約のリンクが無くて審査で戻された、という記録が出ています",
    "NEW — 新着：1/1 から Gemini 3.8 Flash の単価は2倍。同じ上限額だと月の半ばで止まります",
    "VIDEO — Android の expo-video で繰り返し再生の通信量が増え続けるときは、useCaching を入れると止まるそうです",
  ],
  en: [
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "YEARLY — Paid Rork plans can now be billed yearly for about ten months' price. Credits still refill monthly",
    "STUDENT — The Swift Student Challenge 2027 takes submissions from 2/8 to 2/28. It opens in 43 days",
    "REVIEW — A developer's subscription app was sent back because its App Store description had no terms of use link",
    "NEW — New: Gemini 3.8 Flash doubles in price on 1/1, so the same spend cap runs out mid-month",
    "VIDEO — Looping video using endless data in expo-video on Android? A developer reports that useCaching stops it",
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
