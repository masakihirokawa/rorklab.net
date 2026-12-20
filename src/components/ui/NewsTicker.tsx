"use client";

import { useLocale } from "next-intl";

const NEWS_ITEMS: Record<string, string[]> = {
  ja: [
    "EXPO59 — Expo の npm の next が 59.0.5 になりました。latest は 58.1.4 のままです",
    "YEARLY — Rork の有料プランに年払いが加わりました。クレジットは毎月補充され、繰り越しはありません",
    "PRICE — Gemini 3.8・3.7・3.6 Flash の導入価格は 12/31 まで。残り10日、アプリ内 AI 機能の月額の見直しを",
    "SECURE — Android 11 以下で Keystore が再起動すると、secure-store の項目が消える、という報告が出ています",
    "PREVIEW — 高解像度の画像を待つ間は、小さな下絵を先に出して入れ替えると単色の画面を見せずに済みます",
    "OTA — OTA 更新は一部の利用者から段階的に広げると、不具合の影響を小さくできます",
  ],
  en: [
    "EXPO59 — On npm, Expo's next tag is now 59.0.5, while latest stays at 58.1.4",
    "YEARLY — Paid Rork plans can now be billed yearly. Credits still refill monthly and don't roll over",
    "PRICE — Gemini 3.8, 3.7 and 3.6 Flash intro pricing ends 12/31. 10 days left to recheck in-app AI costs",
    "SECURE — Developers report expo-secure-store items vanishing after the Keystore restarts on Android 11 and below",
    "PREVIEW — While a full-size image loads, show a small preview first so users never stare at a blank color",
    "OTA — Roll out OTA updates to a small group first, so a bad release reaches fewer users",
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
