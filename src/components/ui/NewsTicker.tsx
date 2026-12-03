"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "ANIMATE — Rork で四足動物の 3D モデルに、用意された127種のアニメーションを付けられるようになりました（12/2）",
    "FLASH END — AI 機能で使う Gemini Flash 系の導入価格は 12/31 で終了。残り27日です",
    "ROUTER — expo-router 58.0.32 以降、パラメータを undefined にしても再利用された画面に古い値が残る、という報告が出ています",
    "PODFILE — アプリが増えてきたら、iOS の依存は最低バージョン・取得元・版の固定の方針を先に揃えておくと迷いません",
    "ENV — eas.json に書いた環境変数が prebuild で読めないときは、値がどの段階で渡るかを確かめましょう",
    "COST — 公開までの固定費は、Apple と Google の登録料、Rork の月額を年単位で並べると見通せます",
  ],
  en: [
    "ANIMATE — Rork can now animate a 3D model of a four-legged animal with 127 ready-made animations (12/2)",
    "FLASH END — Intro pricing for the Gemini Flash models behind your AI features ends on 12/31, 27 days from now",
    "ROUTER — Since expo-router 58.0.32, a reused screen can keep an old param even after it is set to undefined, users report",
    "PODFILE — Once you ship several apps, settle iOS dependency rules early: minimum version, source and pinned versions",
    "ENV — If an eas.json variable is missing during prebuild, check at which stage the value is passed in",
    "COST — Lay out Apple and Google developer fees plus your Rork plan per year to see the real cost of shipping",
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
