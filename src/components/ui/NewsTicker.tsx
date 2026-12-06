"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "STEER — Rork の作業中に送る発言を、すぐ反映させるか順番待ちにするか選べるようになりました（12/5・全員に提供）",
    "RN 0.89 — React Native 0.89 は RC5 まで進みました（12/3）。安定版の前に手元のアプリで動作を確かめておけます",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り24日です。アプリ内 AI 機能の月額を見直しましょう",
    "PASSWORD — Android で表示中のパスワードにキーボードの候補が出る、という報告がありました。入力欄の設定の見直しが論点です",
    "SDK 27 — 2027年4月から App Store Connect へのアップロードに iOS 27 SDK 以降が必要になります。年明けに準備を",
    "EXPO 58.1 — Expo の最新は expo@58.1.1（12/2）です。SDK 58 に上げたあとは小さな修正版をこまめに取り込みましょう",
  ],
  en: [
    "STEER — While Rork is working, you can now choose whether a new message steers the run right away or waits in the queue (12/5, for everyone)",
    "RN 0.89 — React Native 0.89 has reached RC5 (12/3). A good time to try your app on it before the stable release",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 24 days away. Recheck the monthly cost of in-app AI features",
    "PASSWORD — A report says Android keyboards offered suggestions for a visible password. The fix is in how the field is set up",
    "SDK 27 — From April 2027, uploads to App Store Connect need the iOS 27 SDK or later. Plan for it in the new year",
    "EXPO 58.1 — The latest Expo is expo@58.1.1 (12/2). After moving to SDK 58, keep picking up the small patch releases",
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
