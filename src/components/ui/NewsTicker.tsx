"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO — Expo の latest は 58.1.3（12/12）、SDK 59 は next タグの 59.0.1 です",
    "SHOTS — Rork が作業中に見たスクリーンショットを、要約行で最大4枚まで確かめられるようになりました",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り18日、アプリ内 AI 機能の月額を見直しを",
    "LINK — 起動直後に開いた深いリンクが iOS で無視されることがある、という報告が出ています",
    "EXPORT — プランを見直す前に、プロジェクトのエクスポートを済ませておくと安心です",
    "SWIFT — Swift Student Challenge 2027 は 2/8〜2/28 に応募を受け付けます",
  ],
  en: [
    "EXPO — Expo latest is 58.1.3 (12/12); SDK 59 is on the next tag as 59.0.1",
    "SHOTS — Rork now shows up to four thumbnails of the screenshots it looked at on the action summary line",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 18 days left to recheck in-app AI costs",
    "LINK — Developers report iOS deep links opened during startup being dropped",
    "EXPORT — Before changing your plan, export your projects first",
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
