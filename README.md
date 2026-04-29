# Semantic Video Interface

YouTube動画をGeminiで意味解析し、セグメントごとにマッピングする視聴インタフェースです。

## 概要

1. サイドバーにYouTube URLを追加
2. 動画を再生しながら、任意の評価軸（例: 感情、日常性）を設定
3. GeminiがセグメントごとにAI評価を実行
4. 結果を中央パネルとグラフで可視化

## 技術スタック

- **フロントエンド**: HTML / CSS / JavaScript（バニラ）
- **バックエンド**: Node.js / Express
- **AI**: Google Gemini API（`gemini-2.5-flash`）

## セットアップ

### 必要なもの

- Node.js 18以上
- Gemini API キー（[Google AI Studio](https://aistudio.google.com/) で取得）

### インストール

```bash
git clone https://github.com/NaoyaOkai/Semantic-Video-Interface.git
cd Semantic-Video-Interface
npm install
```

### 環境変数

`.env.example` をコピーして `.env` を作成し、APIキーを設定してください。

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-pro
```

### 起動

```bash
node server/index.js
```

ブラウザで `http://localhost:3000` を開いてください。

## ディレクトリ構成

```
.
├── client/               # フロントエンド
│   ├── index.html
│   ├── script.js
│   ├── plot.js
│   └── style.css
├── server/
│   ├── index.js          # エントリーポイント
│   ├── routes/           # APIルート
│   ├── services/gemini/  # Gemini連携
│   ├── utils/            # ユーティリティ
│   └── storage/          # 解析結果の保存先
├── .env.example
└── package.json
```

## API

| メソッド | パス | 説明 |
|--------|------|------|
| POST | `/youtube-segments` | YouTube URLと動画長を保存 |
| POST | `/evaluate-segments` | セグメントをGeminiで評価 |
| GET  | `/result-file` | 保存済み結果を取得 |
