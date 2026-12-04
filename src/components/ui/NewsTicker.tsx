"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO 58.1 — expo@58.1.1（12/2）で Metro が 0.88.1 に。Expo の既定設定は、まだ対応していない新機能を切った状態で入ります",
    "XMAS PET — Rork のチャットのペットが 12/1〜1/10 は冬の装いに。設定の Preferences で Pet をオンにすると表示されます",
    "FLASH END — Gemini Flash 系の導入価格は 12/31 で終了。残り26日です。アプリの AI 機能の月額を見直す時期です",
    "AUTH LINK — Android でログイン後に App Link でアプリへ戻らない、という報告が出ています。expo-web-browser の版の確かめ方が問われています",
    "ENROLL — Apple Developer Program は個人か法人かで、ストアの表示名と後からの譲渡のしやすさが変わります。最初に決めておきましょう",
    "SDK 27 — 2027年4月から、App Store Connect へのアップロードには iOS 27 SDK 以降が必要になります。準備は年明けからで間に合います",
  ],
  en: [
    "EXPO 58.1 — expo@58.1.1 (12/2) moves Metro to 0.88.1. Expo's default config ships with the new features it doesn't support yet turned off",
    "XMAS PET — Rork's chat pet wears winter outfits from 12/1 to 1/10. Turn on Pet under Preferences in Settings to see it",
    "FLASH END — Introductory Gemini Flash pricing ends on 12/31, 26 days away. A good time to recheck what your app's AI features cost",
    "AUTH LINK — Some report Android sign-ins not returning to the app through an App Link. Checking the expo-web-browser version is the question",
    "ENROLL — Enrolling in the Apple Developer Program as an individual or an organization changes your store name and how easily you can transfer apps",
    "SDK 27 — From April 2027, App Store Connect uploads need the iOS 27 SDK or later. Starting in January leaves enough time",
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
