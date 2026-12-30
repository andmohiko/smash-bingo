# 開発ルール

## 共通ルール

日本語で対応すること

## プロダクト概要

スマンゴ - スマブラビンゴツール。

大乱闘スマッシュブラザーズのファイターで5×5のビンゴカードを生成し、対戦中にマスを埋めていくツール。

- ビンゴカードは全ファイターから25体をランダム抽出して生成する。抽出条件として「必ず含めるファイター」「除外するファイター」「ダッシュファイター除外」「DLCファイター除外」を設定できる
- 各マスは `無選択 → アクティブ → 使用済み → 無選択` の3状態をクリックで循環する
- カードは最大2枚まで並べられる（チーム戦での2人分を想定）
- 部屋コード（6文字のパスコード）を発行して共有すると、Firestore 経由でカードの状態がリアルタイムに同期される

## モジュール構成

単一の Next.js アプリケーション（モノレポではない）。

- `src/pages` - Pages Router のページ。現状は `index.tsx` のみ
- `src/features/bingo` - ビンゴ機能の本体（components / hooks / types / utils）
- `src/components` - 機能横断の汎用UIコンポーネント（Buttons, Inputs, Modals, Layouts など）
- `src/providers` - React Context。`BingoRoomProvider` が部屋の作成・参加・購読・更新を担う
- `src/infrastructure/firestore` - Firestore へのアクセス処理
- `src/hooks` - 機能横断の汎用カスタムフック
- `src/lib/firebase.ts` - Firebase の初期化
- `public/fighters/fighters.json` - ファイターのマスターデータ。クライアントから fetch して取得する

## 技術スタック

- Next.js 14 / Pages Router
- React 18 / TypeScript
- Tailwind CSS v4 ＋ CSS Modules (SCSS)
- Firebase Firestore（認証なし。アクセス制御は `firestore.rules` のスキーマ検証のみ）
- パッケージマネージャは pnpm

## 開発ルール

作業の最後にビルドが通ることを確認すること

```bash
$ pnpm build
```

## Import パスエイリアス

- パスエイリアスは `~/` を使用すること（例: `~/components/Buttons/BasicButton`）
- `tsconfig.json` の `paths` で `~/*` のみ定義されている。`@/` や `#/` は使用禁止

## 状態の同期

- ビンゴカードの状態は `SerializedBingoState` に詰めたうえで Base64 文字列（`btoa(JSON.stringify(...))`）にシリアライズし、Firestore の `rooms/{roomId}` の `card1State` / `card2State` に保存する
- シリアライズ形式を変更する場合、保存済みの文字列は復元できなくなる。後方互換は維持しない方針のため、変更時は既存データが壊れることを前提に進めてよい

## 日付操作

- 日付操作ライブラリは未導入。Firestore の Timestamp → Date 変換は `src/utils/convertDate.ts` を使う
- 日付の加算・比較・フォーマットが必要になったら、JavaScript の Date を直接操作せず日付操作ライブラリの導入を提案すること
