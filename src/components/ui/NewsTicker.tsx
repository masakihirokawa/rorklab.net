"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO 58.1 — expo@58.1.0（11/26）が最新のままです。SwiftPM でビルドするモジュールの依存が整理されました",
    "OPUS 4.5 — Claude API の Opus 4.5 は 2027/1/22 で提供終了と告知されました。移行先は claude-opus-5-5 です",
    "SONNET 4.5 — Claude API の Sonnet 4.5 は明日 11/30 で提供終了、残り1日です。アプリが呼ぶモデル名を確認してください",
    "HMR — 複数のプロジェクトを同時に開くと、開発サーバーが落ちるという報告が出ています",
    "ICON — アプリのアイコンが更新されないときの解説が、引き続きよく読まれています",
    "DESIGN — AI のモデル名はアプリに直書きせず、サーバー側で切り替えられるようにしておくと安心です",
  ],
  en: [
    "EXPO 58.1 — expo@58.1.0 (11/26) is still current, with cleaner dependencies for SwiftPM-built modules",
    "OPUS 4.5 — Opus 4.5 is now scheduled to retire from the Claude API on 2027/1/22. Move to claude-opus-5-5",
    "SONNET 4.5 — Sonnet 4.5 retires from the Claude API tomorrow, 11/30. Check which model your app calls",
    "HMR — Users report the dev server crashing when several projects are open at once",
    "ICON — Our guide to app icons that won't update is still one of the most-read pages",
    "DESIGN — Keep AI model names out of your app binary so you can switch them server-side",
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
