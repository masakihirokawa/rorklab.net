"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NEW — Companion・Rork Max・TestFlight、実機で試す入口の選び方をまとめました。決め手は「誰の iPhone か」です",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 で終了。1/1 からの単価で、アプリ内 AI の上限額を見直しておくと安心です",
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "BUILD429 — Android のビルドが外部の 429 で失敗する、という報告。JitPack だけにある部品を使うアプリが対象です",
    "IMPORT — v0 や Bolt のアプリは、GitHub 経由で Rork へ移せます。画面は作り直しですが、Supabase のデータは多くの場合そのままです",
    "STOREMCP — Claude や ChatGPT に Rork の MCP をつなぐと、ストア審査で気をつける点を聞けます。Rork のアカウントは要りません",
  ],
  en: [
    "NEW — Companion, Rork Max or TestFlight? How to pick a way onto a real iPhone. It starts with whose iPhone it is",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. Recheck the spend cap on your app's AI features at the 1/1 rates",
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "BUILD429 — Android builds on EAS can fail when Maven Central returns a 429, a team reports. Apps with JitPack-only packages are affected",
    "IMPORT — You can move a v0 or Bolt app to Rork through GitHub. Screens get rebuilt, but Supabase data usually carries over",
    "STOREMCP — Connect Rork's MCP server to Claude or ChatGPT and ask which store review rules apply to your app. No Rork account needed",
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
