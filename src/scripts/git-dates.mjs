// 記事の最終更新日を git 履歴から求める（sitemap の lastmod と記事の dateModified で使う）
import { execSync } from 'node:child_process';

let historyUsable;

/**
 * 浅い clone（Cloudflare のビルドなど）では、どのファイルも最後のコミット日になってしまう。
 * その場合は日付を出さない方が検索エンジンに誤った更新日を伝えずに済む。
 */
const hasFullHistory = () => {
  if (historyUsable === undefined) {
    try {
      historyUsable = execSync('git rev-parse --is-shallow-repository', { encoding: 'utf8' }).trim() === 'false';
    } catch {
      historyUsable = false;
    }
  }
  return historyUsable;
};

/** ファイルの最終コミット日時（ISO 8601）。履歴が不完全なときは undefined */
export function gitLastModified(file) {
  if (!hasFullHistory()) return undefined;
  try {
    const out = execSync(`git log -1 --pretty=format:%cI -- "${file}"`, { encoding: 'utf8' }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}
