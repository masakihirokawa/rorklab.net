"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "RN 0.88.2 — React Native 0.88.2 が 12/7 に出ました。RuntimeScheduler のデッドロックや、画面を閉じた後のタッチの不具合が直っています",
    "STEER — Rork の作業中に送る発言を、すぐ反映させるか順番待ちにするか選べるようになりました（12/5・全員に提供）",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り23日です。アプリ内 AI 機能の月額を見直しましょう",
    "EXPO GO — expo start --go で開発ビルドが見つからない、という報告が出ています。Expo Go と開発ビルドの使い分けが論点です",
    "SDK 27 — 2027年4月から App Store Connect へのアップロードに iOS 27 SDK 以降が必要になります。年明けに準備を",
    "RN 0.89 — React Native 0.89 は RC5（12/3）のままです。安定版の前に手元のアプリで動作を確かめておけます",
  ],
  en: [
    "RN 0.88.2 — React Native 0.88.2 shipped on 12/7, fixing a RuntimeScheduler deadlock and touches that stuck after a view unmounted",
    "STEER — While Rork is working, you can now choose whether a new message steers the run right away or waits in the queue (12/5, for everyone)",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 23 days away. Recheck the monthly cost of in-app AI features",
    "EXPO GO — A report says expo start --go never finds the development build. The real question is when to use Expo Go versus a dev build",
    "SDK 27 — From April 2027, uploads to App Store Connect need the iOS 27 SDK or later. Plan for it in the new year",
    "RN 0.89 — React Native 0.89 is still at RC5 (12/3). A good time to try your app on it before the stable release",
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
