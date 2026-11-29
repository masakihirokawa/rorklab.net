"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO 58.1 — Expo は週末の新版なし。expo@58.1.0（11/26）が最新です",
    "RORK — Rork のチャットで、Rork が見た画像を確かめられるようになりました（11/29 の更新）",
    "SONNET 4.5 — Claude API の Sonnet 4.5 は本日 11/30 で提供終了です。アプリの呼び出し先を確認を",
    "AUDIO — expo-audio で再生を止めても、iOS で資源が解放されないという報告が出ています",
    "GITHUB — コードを自分の GitHub にも置くか、Rork の中だけで持つか。判断の分かれ目を整理します",
    "COST — アプリに足した AI 機能の月額は、モデルの切替前後で見積もり直しておくと安心です",
  ],
  en: [
    "EXPO 58.1 — No new Expo release over the weekend. expo@58.1.0 (11/26) is still current",
    "RORK — Rork chats now let you see the images Rork looked at (11/29 update)",
    "SONNET 4.5 — Today, 11/30, is Sonnet 4.5's last day on the Claude API. Check what your app calls",
    "AUDIO — Reports say expo-audio players on iOS keep their resources even after being removed",
    "GITHUB — Keep your code in your own GitHub repo too, or only inside Rork? How to decide",
    "COST — Re-estimate the monthly cost of your app's AI features before and after a model switch",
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
