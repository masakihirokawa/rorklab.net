"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "SUBDOMAIN — Rork で Web アプリをサブドメインだけにつなげるように。ルートと www は今のまま残せます（12/1）",
    "UPDATES — expo-updates 58.0.23 で、Android のリリースビルドが古い runtime version を埋め込む件が直りました",
    "FLASH END — Gemini Flash 系の導入価格は 12/31 まで。残り29日です。AI 機能の月額を見直す時期です",
    "HMR — 開発サーバーが別のサーバーのバンドルを拾って終了してしまう、という報告が出ています",
    "FIRST VIEW — 通常起動・通知・リンクで最初に開く画面を表にしておくと、戻り先の取り違えが減ります",
    "CARBON — Gemini 4 Carbon・Argon が標準単価に。AI 機能の単価を見積もり直すなら入力 $4.00・出力 $20.00（1M）です",
  ],
  en: [
    "SUBDOMAIN — Rork can now connect your web app to a subdomain only, leaving your root domain and www untouched (12/1)",
    "UPDATES — expo-updates 58.0.23 fixes Android release builds embedding a stale runtime version",
    "FLASH END — Intro pricing for Gemini Flash models ends 12/31, 29 days from now. Time to recheck AI feature costs",
    "HMR — Some report the dev server picking up another server's bundle and then exiting",
    "FIRST VIEW — Map the first screen for a normal launch, a notification, and a link, and back navigation stops surprising you",
    "CARBON — Gemini 4 Carbon and Argon are now at standard rates: $4.00 input, $20.00 output per 1M tokens",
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
