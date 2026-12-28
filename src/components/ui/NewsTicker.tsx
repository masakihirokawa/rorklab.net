"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NEW — 会員登録のないアプリで、家族との共有リストを守る方法をまとめました。匿名の ID と、締め切りのある招待コードを使います",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り2日、アプリ内 AI の上限額を見直しておくと安心です",
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "PASSWORD — iOS で強力なパスワードの提案を断ると、空に見える欄の古い値が残る、という報告。会員登録の画面で試しておくと安心です",
    "NOMAC — Mac がなくても、Rork のシミュレーターならスマホのブラウザで iPhone アプリの画面を確かめられます",
    "RECORD — 直してほしい動きは、Rork の画面録画で見せられます。1本60秒までで、そのままチャットに添付されます",
  ],
  en: [
    "NEW — How to protect a shared list in an app with no sign-up, using anonymous IDs and invite codes that expire",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 2 days left to recheck the spend cap on your app's AI features",
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "PASSWORD — Decline an iOS strong password and a React Native form may keep it while the field looks empty, a developer reports",
    "NOMAC — No Mac? Rork's cloud simulator lets you try your iPhone app in a browser, even on your phone",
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
