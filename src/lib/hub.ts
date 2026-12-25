import { getArticles, getBlogPosts, type ArticleMeta } from "@/lib/content";
import { HUB_PICKS } from "@/config/hub-picks";

export interface HubPick {
  href: string;
  title: string;
}

// カテゴリ一覧の先頭に出す「まず読む記事」（2026-12-25）。
// 一覧は日付順で剪定（noindex）記事も混ざるため、検索に出している記事への近道を 1 ページ目の先頭に置く。
// 手選び（config/hub-picks.ts）→ 残りはこのカテゴリの noindex でない記事を更新の新しい順。一覧の先頭 skipTop 件と重なるものは足さない。
export function buildHubPicks(locale: string, category: string, inCategory: ArticleMeta[], max = 6, skipTop = 6): HubPick[] {
  const prefix = locale === "ja" ? "" : `/${locale}`;
  const out: HubPick[] = [];
  const seen = new Set<string>();
  const push = (path: string, title: string) => {
    if (seen.has(path) || out.length >= max) return;
    seen.add(path);
    out.push({ href: `${prefix}${path}`, title });
  };
  const manual = HUB_PICKS[category] || [];
  if (manual.length > 0) {
    const all = getArticles(locale);
    const blogs = getBlogPosts(locale);
    for (const p of manual) {
      const m = p.match(/^\/articles\/([^/]+)\/([^/]+)$/);
      const b = p.match(/^\/blog\/([^/]+)$/);
      if (m) {
        const a = all.find((x) => x.category === m[1] && x.slug === m[2]);
        if (a && !a.noindex) push(p, a.title);
      } else if (b) {
        const post = blogs.find((x) => x.slug === b[1]);
        if (post) push(p, post.title);
      }
    }
  }
  const top = new Set(inCategory.slice(0, skipTop).map((a) => a.slug));
  const rest = inCategory
    .filter((a) => !a.noindex && !top.has(a.slug))
    .sort((x, y) => (y.updated || y.date || "").localeCompare(x.updated || x.date || ""));
  for (const a of rest) push(`/articles/${a.category}/${a.slug}`, a.title);
  return out;
}
