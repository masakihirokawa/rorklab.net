"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "ASTRA — Rork に GPT-6.3 Astra が入りました（12/11）。1通あたり GPT-6.2 Sol の約4倍のクレジットを使います",
    "SDK 59 — expo@59.0.0 は npm の next タグで、latest は 58.1.2 のままです。SDK 58 のアプリは正式な告知を待ってからで間に合います",
    "PRICE — アプリ内で Gemini 3.8・3.7・3.6 Flash を使っているなら、12/31 で導入価格が終わり入出力とも2倍に。残り19日です",
    "FILE — iOS で File.move の上書きを使うと、移動の前に移動先が消える、という報告が出ています",
    "RELEASE — 初めての公開日は、開発者登録と審査の待ち時間から逆算すると無理なく決められます",
    "IOS27 — 2027年4月から App Store Connect へのアップロードに iOS 27 SDK 以降が必要になります。年明けに Xcode の更新計画を",
  ],
  en: [
    "ASTRA — Rork added GPT-6.3 Astra on 12/11. Each message uses about 4 times the credits of GPT-6.2 Sol",
    "SDK 59 — expo@59.0.0 sits on the npm next tag while latest is still 58.1.2. SDK 58 apps can wait for the official announcement",
    "PRICE — If your app calls Gemini 3.8, 3.7 or 3.6 Flash, intro pricing ends 12/31 and input and output prices double. 19 days left",
    "FILE — Developers report that File.move with overwrite on iOS deletes the destination before the move happens",
    "RELEASE — Plan your first launch date backward from developer enrollment and review wait times",
    "IOS27 — From April 2027, App Store Connect uploads need the iOS 27 SDK or later. Plan your Xcode update early in the new year",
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
