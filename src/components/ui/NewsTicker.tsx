"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "STEER — 12/5 から、Rork が作業中でも送った指示をすぐ反映させるか、順番待ちにするかを選べるようになりました",
    "EXPO 58.1 — Expo の最新は expo@58.1.1（12/2・Metro 0.88.1）のままです。上げる前に手元のビルドを確かめておくと安心です",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り25日。アプリ内 AI 機能の月額を見積もり直す時期です",
    "SPLASH — 再読み込みのタイミングでスプラッシュ画面が残り、タップも効かなくなる、という問いが出ています",
    "SDK 27 — 2027年4月から App Store Connect へのアップロードは iOS 27 SDK 以降が必須に。年明けに段取りを決めておきましょう",
    "DEV MODE — 実機で最初に動かすときは、端末のデベロッパモードと、ビルドに使う Apple ID が揃っているかを先に確かめます",
  ],
  en: [
    "STEER — Since 12/5 you can choose whether a message sent while Rork is working takes effect right away or waits in the queue",
    "EXPO 58.1 — Expo is still at expo@58.1.1 (12/2, Metro 0.88.1). Worth checking your own build before upgrading",
    "PRICE — Intro pricing for Gemini 3.8, 3.7 and 3.6 Flash ends 12/31, 25 days out. A good time to re-estimate in-app AI costs",
    "SPLASH — Some developers see the splash screen stay up after a reload, with taps passing straight through",
    "SDK 27 — From April 2027, App Store Connect uploads need the iOS 27 SDK or later. Plan the switch early in the new year",
    "DEV MODE — Before the first run on a real device, check Developer Mode on the phone and the Apple ID your build uses",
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
