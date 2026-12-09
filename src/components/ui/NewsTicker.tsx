"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "RN 0.89 — React Native 0.89.0 の安定版が 12/9 に出ました。assets-registry の削除など破壊的変更があります",
    "SEO — Rork に無料の SEO 監査が加わりました（12/9）。Web 付きのプロジェクトで 100点満点の評価と直す候補が出ます",
    "PRICE — アプリ内で使う Gemini 3.8・3.7・3.6 Flash は 12/31 で導入価格が終わります。残り21日です",
    "ICLOUD — iCloud にしかない写真が1枚あるだけで、写真の複数選択がすべて失敗する、という報告が出ています",
    "EXPO — Expo の最新は expo@58.1.2（12/8）。React Native 0.89 への対応時期はまだ確認できていません",
    "ALT — 「Rork のほかの選択肢」を探す検索が見られます。作りたいものから選ぶのが近道です",
  ],
  en: [
    "RN 0.89 — React Native 0.89.0 shipped as stable on 12/9, with breaking changes such as the removal of assets-registry",
    "SEO — Rork added a free SEO audit on 12/9. Projects with a website get a score out of 100 and fixes to apply",
    "PRICE — If your app uses Gemini 3.8, 3.7 or 3.6 Flash, intro pricing ends 12/31, 21 days away",
    "ICLOUD — A report says one iCloud-only photo makes the whole multi-photo selection fail in expo-image-picker",
    "EXPO — Expo's latest is expo@58.1.2 (12/8). When it will support React Native 0.89 is not yet confirmed",
    "ALT — People are searching for Rork alternatives. Picking by what you want to build is the quickest way to choose",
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
