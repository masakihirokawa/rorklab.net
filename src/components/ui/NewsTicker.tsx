"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
    "YEARLY — Rork の有料プランは年払いを選べます。料金は約10か月分、クレジットはこれまでどおり毎月の補充です",
    "PRICE — Gemini 3.8 Flash の導入価格は 12/31 まで。残り3日、アプリ内 AI の上限額を見直しておくと安心です",
    "SQLITE — Android で expo-sqlite を閉じるとき、実行中の処理と重なると落ちる、という報告。終わりを待ってから閉じると安心です",
    "LOGIN — アカウントが中心の機能でなければ、ログインなしで使えるように、と App Store の審査基準は求めています",
    "PREBUILD — SDK 57 以降の expo prebuild は、ios と android を既定で作り直します。手で直した箇所は先に控えておきましょう",
  ],
  en: [
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
    "YEARLY — Paid Rork plans can now be billed yearly for about ten months' price. Credits still refill monthly",
    "PRICE — Gemini 3.8 Flash intro pricing ends 12/31. 3 days left to recheck the spend cap on your app's AI features",
    "SQLITE — Closing an expo-sqlite database mid-query can crash Android apps, a developer reports. Let the work finish first",
    "LOGIN — If accounts aren't central to your app, App Store guidelines say people should be able to use it without a login",
    "PREBUILD — Since SDK 57, expo prebuild regenerates your ios and android folders by default. Save manual edits first",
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
