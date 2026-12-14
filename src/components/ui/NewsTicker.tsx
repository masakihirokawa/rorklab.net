"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "SHARE — Rork の Share 画面で、名前で招待した人とリンクで参加した人が分かれて表示されるようになりました",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り16日、アプリ内 AI 機能の月額を見直しを",
    "WEB — expo-router の Web 版で、行き来した画面が残り続けメモリが増える、という報告が出ています",
    "CACHE — 2027/1/12 から Gemini 4 のキャッシュ書き込みは1.25倍に。残り28日、アプリ内 AI の費用を見直しを",
    "EXPORT — プランを下げる前に、プロジェクトを書き出しておく順番を決めておくと安心です",
    "SWIFT — Swift Student Challenge 2027 は 2/8〜2/28 に応募を受け付けます",
  ],
  en: [
    "SHARE — Rork's Share dialog now lists people invited by name separately from those who joined via link",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 16 days left to recheck in-app AI costs",
    "WEB — Developers report expo-router on web keeping visited screens mounted, so memory keeps growing",
    "CACHE — From 2027/1/12, Gemini 4 cache writes cost 1.25x. 28 days left to recheck in-app AI costs",
    "EXPORT — Before downgrading your plan, decide the order in which you export your projects",
    "SWIFT — The Swift Student Challenge 2027 is open for submissions 2/8–2/28",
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
