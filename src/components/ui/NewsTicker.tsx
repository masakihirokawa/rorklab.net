"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo の npm の next が 59.0.3 になりました。latest は 58.1.4 のままです",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り13日、アプリ内 AI 機能の月額の見直しを",
    "METRO — 開発ビルドの一覧に手元の Metro が出なくなった、という報告が出ています",
    "PREVIEW — 高解像度の画像を待つ間は、小さな下絵を先に出して入れ替えると単色の画面を見せずに済みます",
    "ENV — eas.json に書いた環境変数は、prebuild の段階で読めているかを先に確かめると迷いません",
    "BACK — 「戻る」を止める処理は、入れ子の画面だと効き方が変わることがあります",
  ],
  en: [
    "EXPO59 — On npm, Expo's next tag is now 59.0.3, while latest stays at 58.1.4",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 13 days left to recheck in-app AI costs",
    "METRO — Developers report the local Metro server no longer showing up in dev builds' server list",
    "PREVIEW — While a full-size image loads, show a small preview first so users never stare at a blank color",
    "ENV — Check that eas.json environment variables actually reach the prebuild step before you debug further",
    "BACK — Blocking the back action can behave differently on screens inside nested layouts",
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
