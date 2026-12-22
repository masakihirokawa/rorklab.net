"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo の npm は 12/22 に next が 59.0.6、latest が 58.1.5 になりました",
    "MCP — Claude や ChatGPT に rork.com/mcp をつなぐと、ストア審査で気をつける規約を確かめられます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り8日、アプリ内 AI 機能の月額の見直しを",
    "AUDIO — Android の AudioPlaylist が、再生エラーのあと play() で再開しない、という報告が出ています",
    "PREVIEW — 高解像度の画像を待つ間は、小さな下絵を先に出して入れ替えると単色の画面を見せずに済みます",
    "NEW — 新着：OTA 更新のあと iOS だけ起動のたびに落ちるとき",
  ],
  en: [
    "EXPO59 — On npm, Expo moved to 59.0.6 on next and 58.1.5 on latest on 12/22",
    "MCP — Connect rork.com/mcp to Claude or ChatGPT to check which store review rules apply to your app",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 8 days left to recheck in-app AI costs",
    "AUDIO — A developer reports AudioPlaylist.play() doing nothing on Android after a playback error",
    "PREVIEW — While a full-size image loads, show a small preview first so users never stare at a blank color",
    "NEW — New: When iOS crashes on every launch after an OTA update",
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
