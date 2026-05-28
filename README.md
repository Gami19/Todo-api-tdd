# todo-api-tdd

TypeScript・Express・Jest を使い、**テスト駆動開発（TDD）** と **レイヤードアーキテクチャ** で Todo REST API を構築する学習用リポジトリです。

参考書籍: [TypeScriptで始めるTDDハンズオン レイヤードアーキテクチャでのAPI開発](https://zenn.dev/nezumizuki/books/3a7f70aab092f1)

## 概要

本プロジェクトは、上記 Zenn 本の手順に沿って次を学ぶことを目的としています。

- TypeScript と Express.js による RESTful API の開発
- Jest による TDD（Red → Green → Refactor）の実践
- Repository / Service / Controller のレイヤー分離
- バリデーション・検索・更新・削除など、実務で必要な CRUD 周辺の実装

## 技術スタック

| 区分 | 技術 |
|------|------|
| 言語 | TypeScript |
| ランタイム | Node.js |
| Web フレームワーク | Express.js |
| テスト | Jest, ts-jest |
| 開発手法 | TDD |

## 前提条件

- [Node.js](https://nodejs.org/)（LTS 推奨）
- npm

## セットアップ

```bash
# 依存関係のインストール
npm install

# テストの実行（開発環境の確認）
npm test
```

ウォッチモードでテストを実行する場合:

```bash
npm run test:watch
```

## スクリプト

| コマンド | 説明 |
|----------|------|
| `npm test` | テストを 1 回実行 |
| `npm run test:watch` | ファイル変更を監視してテストを再実行 |

## アーキテクチャ（目標構成）

書籍では、責務ごとにレイヤーを分けて実装を進めます。

```text
[ HTTP リクエスト ]
        ↓
  Controller  … リクエスト/レスポンスの変換、HTTP ステータス
        ↓
  Service     … ビジネスロジック、ユースケースの orchestration
        ↓
  Repository  … データの永続化・取得（本書ではメモリ上の実装から開始）
```

### レイヤーの役割

| レイヤー | 責務 |
|----------|------|
| **Repository** | Todo の保存・取得・更新・削除など、データアクセス |
| **Service** | バリデーションや業務ルールを含むユースケース |
| **Controller** | Express のルートハンドラ。Service を呼び出し JSON で返す |

## ディレクトリ構成（予定）

書籍の進行に合わせて、おおよそ次の構成を目指します。

```text
src/
├── type.ts              # ドメイン型（Todo など）
├── repository/          # 第3章〜第7章
├── service/             # 第8章〜第10章
├── controller/          # 第11章〜第13章
└── app.ts               # 第14章（アプリケーション起動）
```

## 学習の進め方（書籍との対応）

| 章 | 内容 |
|----|------|
| 第1章 | はじめに |
| 第2章 | 開発環境の構築 |
| 第3章〜第7章 | Repository レイヤー（基礎・バリデーション・検索・更新・削除） |
| 第8章〜第10章 | Service レイヤー |
| 第11章〜第13章 | Controller レイヤー（エンドポイント実装） |
| 第14章 | 実行環境の構築と動作確認 |
| 第15章 | 総括 |

各章では **テストを先に書く（Red）→ 最小実装（Green）→ リファクタ（Refactor）** の TDD サイクルを回しながら進めます。

## TDD の基本サイクル

1. **Red** … 失敗するテストを書く（期待する振る舞いをコードで表現）
2. **Green** … テストが通る最小限の実装を書く
3. **Refactor** … 重複や命名を整え、設計を保ちながら改善する

テストは「実装の詳細」ではなく「振る舞い」を検証するように書くと、リファクタしやすくなります。

## 現在の実装状況

- [x] 開発環境（TypeScript, Jest, Express の依存関係）
- [x] `Todo` / `CreateTodoDTO` 型の定義（`src/type.ts`）
- [x] Jest 動作確認用サンプルテスト（`src/sample.test.ts`）
- [ ] Repository レイヤー
- [ ] Service レイヤー
- [ ] Controller レイヤー
- [ ] アプリケーションの起動・API 動作確認

## ライセンス

ISC
