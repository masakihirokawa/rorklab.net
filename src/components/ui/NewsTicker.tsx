"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "ANIMATE — Rork で四足動物の 3D モデルに、用意された127種のアニメーションを付けられるようになりました",
    "METRO 0.88 — expo@58.1.1 で Metro 0.88.1 に。破壊的な変更は Expo の既定設定で外されています",
    "FLASH END — AI 機能で使う Gemini Flash 系の導入価格は 12/31 で終了。残り28日です",
    "SANDBOX — macOS のサンドボックス内で expo run:ios が動かない、という報告が出ています",
    "PNPM — pnpm のローカルモジュールが EAS Build で登録されない件など、モノレポ構成の問いが続いています",
    "IOS 27 — 2027年4月から、App Store Connect への提出には iOS 27 SDK 以降が必要になります",
  ],
  en: [
    "ANIMATE — Rork can now animate a 3D four-legged animal with 127 ready-made animations",
    "METRO 0.88 — expo@58.1.1 moves to Metro 0.88.1, with Expo's defaults opting out of its breaking changes",
    "FLASH END — Launch pricing for the Gemini Flash models behind AI features ends on 12/31, 28 days from now",
    "SANDBOX — Some developers report expo run:ios failing inside a macOS sandbox",
    "PNPM — Monorepo questions keep coming, such as local pnpm modules missing from EAS Build",
    "IOS 27 — From April 2027, App Store Connect uploads require the iOS 27 SDK or later",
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
