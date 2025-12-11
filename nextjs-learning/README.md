# Next.js 学習プロジェクト 🎓

ReactとNext.jsを基礎から学び、最終的にチャットアプリを作成するプロジェクトです。

## 🎯 最終ゴール

**リアルタイムチャットアプリケーション**
- フロントエンド: Next.js (React)
- バックエンド: FastAPI (WebSocket対応)
- リアルタイム通信・メッセージ履歴・複数ルーム対応

---

## 📚 学習ロードマップ

### Phase 1: React基礎 (1-2週間) 👈 **現在ここ！**

**ディレクトリ:** `01-react-basics/`

**学習内容:**
- ✅ Reactコンポーネント・JSX
- ✅ Props と State
- ✅ Hooks（useState, useEffect）
- ✅ イベントハンドリング

**作るもの:**
- カウンターアプリ
- ToDoリスト
- 簡単なフォーム

**📖 詳細:** [`01-react-basics/LEARNING_GUIDE.md`](./01-react-basics/LEARNING_GUIDE.md)

---

### Phase 2: Next.js基礎 (1-2週間)

**ディレクトリ:** `02-nextjs-intro/`

**学習内容:**
- Next.js App Router
- ファイルベースルーティング
- Server Components vs Client Components
- レイアウト・ページ遷移

**作るもの:**
- 複数ページのブログ風サイト
- 動的ルーティングのサンプル

---

### Phase 3: スタイリング・UI (1週間)

**ディレクトリ:** `02-nextjs-intro/` (継続)

**学習内容:**
- Tailwind CSS
- レスポンシブデザイン
- コンポーネントライブラリ（shadcn/ui等）

**作るもの:**
- スタイリングされたプロフィールページ

---

### Phase 4: API連携 (1週間)

**ディレクトリ:** `03-api-integration/`

**学習内容:**
- fetch/axios でのAPI呼び出し
- Next.js API Routes
- FastAPIとの連携
- CORS設定

**作るもの:**
- FastAPIと連携するCRUDアプリ

---

### Phase 5: チャットアプリ実装 (2-3週間)

**ディレクトリ:** `04-chat-app/`

#### 5-1. 基本機能
- メッセージ送信・表示
- ユーザー名設定
- REST API での通信

#### 5-2. リアルタイム機能
- WebSocket導入
- リアルタイムメッセージ更新

#### 5-3. 追加機能
- ルーム/チャンネル機能
- メッセージ履歴保存（DB）
- 認証機能（オプション）

---

## 🚀 はじめ方

### 1. Phase 1から始める

```bash
cd 01-react-basics
npm run dev
```

ブラウザで `http://localhost:5173` を開く

### 2. 学習ガイドを読む

各ディレクトリの `LEARNING_GUIDE.md` を参照

---

## 🛠 技術スタック

| 領域 | 技術 |
|------|------|
| **フロントエンド** | Next.js 15, React 19, Tailwind CSS |
| **バックエンド** | FastAPI, WebSocket |
| **状態管理** | React Hooks (まずは基本から) |
| **開発ツール** | Vite (React学習), Next.js CLI |

---

## 📝 学習の進め方

1. **焦らず段階的に**: 各Phaseをしっかり理解してから次へ
2. **手を動かす**: コードを書いて、試して、失敗して学ぶ
3. **質問する**: わからないことはClaude に聞いてください！
4. **復習する**: 前のPhaseの内容を忘れたら戻る

---

## 🎓 参考リソース

- [React公式ドキュメント](https://ja.react.dev/)
- [Next.js公式ドキュメント](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [FastAPI公式ドキュメント](https://fastapi.tiangolo.com/ja/)

---

## ✅ 進捗チェック

- [ ] Phase 1: React基礎
  - [ ] カウンターアプリ
  - [ ] ToDoリスト
  - [ ] フォーム入力
- [ ] Phase 2: Next.js基礎
- [ ] Phase 3: スタイリング・UI
- [ ] Phase 4: API連携
- [ ] Phase 5: チャットアプリ

---

頑張りましょう！🎉
