"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "RORK — Rork のオートメーションが、設定したタイムゾーンどおりに動くようになりました（11/30 の更新）",
    "EXPO 58.1 — Expo は expo@58.1.0（11/26）が最新です",
    "2.5 ROUTE — 本日 12/1 から Gemini 2.5 系は自動で振り替わります。アプリの呼び出し先と単価を確認を",
    "DEEP LINK — 通知やリンクから開いたとき、元の画面や値が失われるという報告が出ています",
    "SUPABASE — AI が作ったアプリの裏側の設定を、公開前に確かめたいという声が増えています",
    "DESIGN — 通知やリンクから開いたときの戻る先を先に決めておくと、起動のたびに迷いません",
  ],
  en: [
    "RORK — Rork automations now run on time in whatever time zone they were set (11/30 update)",
    "EXPO 58.1 — expo@58.1.0 (11/26) is still the latest Expo release",
    "2.5 ROUTE — From today, 12/1, Gemini 2.5 calls are rerouted. Check what your app calls and the new rates",
    "DEEP LINK — Reports say opening an app from a notification or link can lose the screen and its params",
    "SUPABASE — More builders want to check the backend settings of AI-built apps before launch",
    "DESIGN — Decide where a notification or link should land first, and launches stop getting lost",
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
