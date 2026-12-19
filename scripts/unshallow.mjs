// Cloudflare のビルドは浅い clone で動くため、記事の更新日を正しく取れるよう git 履歴を取り直す。
// 失敗してもビルドは止めない（その場合、更新日は出力されない）。
import { execSync } from 'node:child_process';

const run = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

try {
  if (run('git rev-parse --is-shallow-repository') === 'true') {
    run('git fetch --unshallow --quiet');
    console.log('[unshallow] git の全履歴を取得しました');
  }
} catch (error) {
  console.warn('[unshallow] git の全履歴を取得できませんでした。記事の更新日は出力されません。', error.message);
}
