"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "SDK 59 — Expo で SDK 59 の分岐が切られました（12/9）。正式版の配布時期は未確認です。SDK 58 のアプリは告知を待ってからで間に合います",
    "PRICE — アプリ内で Gemini 3.8・3.7・3.6 Flash を使っているなら、12/31 で導入価格が終わり入出力とも2倍に。残り20日です",
    "KOTLIN — SDK 58 の Android で Kotlin 2.5.0 のコンパイラ成果物が見つからずビルドが止まる、という報告が出ています",
    "COMPARE — Rork の代わりを探す検索が続いています。作りたいものが Web 中心かアプリ中心かで選び方が変わります",
    "IOS27 — 2027年4月から App Store Connect へのアップロードに iOS 27 SDK 以降が必要になります。年明けに Xcode の更新計画を",
    "PREVIEW — 大きな画像を開く画面は、小さな下絵を先に出すと待ち時間が短く感じられます",
  ],
  en: [
    "SDK 59 — Expo cut the SDK 59 branch on 12/9. The stable release date is not confirmed yet, so SDK 58 apps can wait for the announcement",
    "PRICE — If your app calls Gemini 3.8, 3.7 or 3.6 Flash, intro pricing ends 12/31 and input and output prices double. 20 days left",
    "KOTLIN — Developers report SDK 58 Android builds failing because the Kotlin 2.5.0 compiler artifacts cannot be found",
    "COMPARE — Searches for Rork alternatives keep coming in. Whether you are building mostly for the web or for phones changes the right pick",
    "IOS27 — From April 2027, App Store Connect uploads need the iOS 27 SDK or later. Plan your Xcode update early in the new year",
    "PREVIEW — On screens that open large images, showing a small placeholder first makes the wait feel shorter",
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
