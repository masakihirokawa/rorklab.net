// カテゴリ一覧（1 ページ目）の先頭「まず読む記事」に出す手選びのページ（2026-12-25）。
// 検索で表示のあるページ（_quality_audit/_demand/gsc_page_queue_*.tsv）から選ぶ。path はロケール接頭辞なし（/articles/{category}/{slug} か /blog/{slug}）。
// 存在しない・noindex のものは lib/hub.ts が黙って落とす。空のカテゴリは「検索に出している記事を更新の新しい順」で埋まる。
export const HUB_PICKS: Record<string, string[]> = {
  "rork-basics": [
    "/articles/rork-basics/rork-pricing-plan-honest-comparison-2026",
    "/articles/rork-ai/rork-ai-app-builder-2026-review-3months-honest",
    "/blog/rork-companion-real-device-testing-guide",
    "/blog/nocode-vs-rork-honest-comparison-2026",
  ],
  "rork-ai": [
    "/articles/rork-ai/rork-ai-app-builder-2026-review-3months-honest",
    "/articles/rork-ai/rork-max-ai-capabilities-deep-dive",
    "/blog/rork-ai-claude-gemini-integration",
  ],
  "rork-business": [
    "/articles/rork-business/rork-app-release-real-case-study-revenue-guide",
    "/articles/rork-business/rork-indie-developer-first-year-revenue-playbook-2026",
    "/articles/rork-business/rork-app-store-aso-pricing-iap-strategy",
    "/articles/rork-business/rork-admob-monetization-strategy",
  ],
  "rork-dev": [
    "/articles/rork-dev/rork-linking-canopenurl-ios-false-lsapplicationqueriesschemes-fix",
    "/articles/rork-dev/rork-expo-japanese-search-index-two-char-blind-spot",
    "/articles/rork-dev/rork-sign-in-with-apple-server-verification-account-deletion-guide",
  ],
};
