# 下書きの形

下書きは7〜8割まで書いた状態で渡し、本人が足すのは「思ったこと」の一か所だけにします。

## ファイル名

`src/pages/posts/YYMMDD-<8桁の16進>.md`。`scripts/create-post.js`（`pnpm post`）と同じ形です。

## テンプレート

フロントマターは `scripts/create-post.js` のテンプレートに合わせ、下書きのあいだは `noindex: true` を足します。

```markdown
---
layout: ../../layouts/MarkdownPostLayout.astro
title: '記事のタイトル'
pubDate: YYYY-MM-DD
description: '記事の説明（エージェントが書いた案。本人が直してよい）'
author: 'lcyou'
image:
    url: 'https://docs.astro.build/assets/rose.webp'
    alt: 'ピンク色に輝く暗い背景に浮かぶAstroのロゴ。'
tags: ["tech"]
index: false # true にすると検索エンジンに載せる（sitemap にも出る）
noindex: true # 下書きのあいだは RSS と Bluesky に出さない。公開するときに外す
---

<!-- ✍️ lCyou: 「思ったこと」を書いてください。確認してほしいことは PR 本文にあります -->

何の話か、何をしたかを2〜3文で。

## モチベーション

なぜやったか、誰向けか。

## やったこと

## 詰まったところ

## どう解決したか

## 思ったこと

<!-- ✍️ lCyou: ここに一言。材料: （本人の発言の要約。そのまま引用しない） -->

## まとめ

## 参考
```

## 書き方の注意

- 見出しは中身に合わせて変えてかまいません。構成の順番は style-guide.md に従います。
- 「思ったこと」は空けておき、材料は HTML コメントに置きます。
- ✍️ の目印は冒頭と「思ったこと」の2か所に置き、どこを書けばいいかが一目でわかるようにします。
- `noindex: true` は、記事フォルダに置いた下書きが RSS 経由で Bluesky に自動投稿されないようにするためのものです。
