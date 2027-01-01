# AGENTS.md

このリポジトリで作業するエージェント（Claude Code、Codex、ほかのコーディングエージェントも含む）向けの入口です。
記事を書く・直すときの型とガードは `docs/writing/` にあり、**記事に触る作業では毎回そこを読んでから始めます。**

## 記事を書く・直すときに読むもの

| ファイル | 中身 |
| :--- | :--- |
| [docs/writing/style-guide.md](docs/writing/style-guide.md) | 記事の型、長さの目安、文体、修正で文章を膨らませないためのルール |
| [docs/writing/guardrails.md](docs/writing/guardrails.md) | 事実と違うことを書かないためのガード、公開リポジトリに書いてはいけないもの |
| [docs/writing/draft-template.md](docs/writing/draft-template.md) | 下書きのフロントマターと本文の形 |

ルールどうしがぶつかったときは guardrails.md を優先します。

## 前提（このリポジトリの事実）

- 記事は `src/pages/posts/` の Markdown ファイルです。ファイル名は `YYMMDD-<8桁の16進>.md`。`pnpm post`（`scripts/create-post.js`）と同じ形で作ります。
- このリポジトリは公開されています。PR を立てた時点で、マージ前でも中身は誰でも読めます。
- `src/pages/posts/` にある記事は `noindex: true` でない限り RSS（`src/pages/rss.xml.js`）に入り、GitHub Actions（`.github/workflows/bluesky-post.yml`）が Bluesky に投稿します。下書きは必ず `noindex: true` にしておきます。
- 検索エンジンに載せるかは `index: true` で記事ごとに選びます。既定は載せません。下書きは `index: false` のままにします。
- PR には Netlify のデプロイプレビューが付きます。本人はそれで見た目を確かめます。

## 新しい下書きを作るとき

1. 本人が「この記事を書く」と決めたものだけを扱います。
2. style-guide.md と guardrails.md を読みます。
3. draft-template.md の形で `src/pages/posts/` に記事ファイルを作ります。
4. 「思ったこと」の節は書かずに空けておきます（本人が書く）。
5. guardrails.md の「PR を出す前のチェック」を通します。
6. PR 本文に「確認してほしいこと」を最大5件並べます。
7. マージは本人がします。エージェントはマージしません。

## 既存の下書きを直すとき（声やチャットでの修正指示）

1. 指示された箇所だけを直します。ほかの段落には触りません。
2. 直した後、記事全体を style-guide.md の型と長さの目安に照らして読み直します。
3. 段落を足したら、重複や言い換えを同じくらい削ります。目安を超えたら PR のコメントで字数を知らせます。
4. 直した箇所に、出典のない事実が増えていないかを guardrails.md に沿って確かめます。
5. 同じ PR に積みます。新しい PR は立てません。

## 記事以外の変更

記事の作業のついでに、記事以外のファイル（レイアウト、設定、スクリプト）を変えません。必要なら別の PR に分けます。
