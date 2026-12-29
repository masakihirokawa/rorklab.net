"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NEW — 会員登録のないアプリで、家族との共有リストを守る方法をまとめました。匿名の ID と、締め切りのある招待コードを使います",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り1日、アプリ内 AI の上限額を見直しておくと安心です",
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "LOGIN — Android でブラウザがあるのにログイン画面が開かない、という報告。端末の再起動で直った例があります",
    "COMPANION — Rork Companion は、USB でつないだ iPhone にアプリを入れる無料のアプリです。Windows でも Mac でも使えます",
    "RECORD — 直してほしい動きは、Rork の画面録画で見せられます。1本60秒までで、そのままチャットに添付されます",
  ],
  en: [
    "NEW — How to protect a shared list in an app with no sign-up, using anonymous IDs and invite codes that expire",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 1 day left to recheck the spend cap on your app's AI features",
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "LOGIN — Android login page won't open even with a browser installed? Restarting the phone fixed it for one Expo team",
    "COMPANION — Rork Companion is a free Windows and Mac app that installs your Swift app on an iPhone over USB",
    "RECORD — Show Rork the bug instead of describing it. Screen recordings run up to 60 seconds and attach to your chat",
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
