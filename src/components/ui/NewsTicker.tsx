"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "NEW — 機種変更でお気に入りが消えるアプリに、一行の文字で運ぶ引っ越し機能を足す方法をまとめました。アカウントは要りません",
    "SECRETS — Rork で EXPO_PUBLIC_ から始まる変数は、アプリを入れた人なら誰でも読めます。秘密の鍵には付けないのが安心です",
    "CACHE — Gemini 4 のキャッシュ書き込みは 1/12 から基本単価の1.25倍に。残り10日です。アプリ内 AI の月額の見直しを",
    "REJECTED — 同じ理由で4回却下された原因は、提出したアプリに課金の鍵が入っていないことでした。先に中身を確かめると近道です",
    "IMAGE — Android の expo-image で、画像を2回続けて切り替えると古い方が残ることがある、という報告が出ています",
    "EXPO59 — Expo SDK 59 の安定版は1月上旬の予定です。試すときは、公開中のアプリと別のブランチに分けておくと安心です",
  ],
  en: [
    "NEW — Favorites lost on a new phone? How to add a move feature that carries them in one line of text, no account needed",
    "SECRETS — In Rork, anyone who installs your app can read variables that start with EXPO_PUBLIC_. Never use it for a private key",
    "CACHE — Gemini 4 cache writes go to 1.25x the base input rate on 1/12, 10 days from now. Recheck your in-app AI costs",
    "REJECTED — Four App Store rejections, one cause: the purchase key was missing from the submitted app. Check the build first",
    "IMAGE — Switch an image twice in a row with expo-image on Android and the older one can stay on screen, a user reports",
    "EXPO59 — Expo plans to ship SDK 59 stable in early January. Try it on a separate branch from your live app",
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
