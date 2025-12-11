# React 基礎学習ガイド 🚀

このディレクトリでReactの基礎を学びます。段階的に進めていきましょう！

## 📚 Phase 1-1: React基本概念を理解する

### 学習内容
- ✅ Reactとは何か？
- ✅ コンポーネントの概念
- ✅ JSX文法
- ✅ Props（プロパティ）
- ✅ State（状態管理）

---

## 🎯 演習1: カウンターアプリ（30分〜1時間）

### 目的
- `useState` フックの使い方を学ぶ
- イベントハンドリングを理解する
- ボタンクリックで状態を更新する

### 作るもの
```
[ カウント: 0 ]
[  +  ] [  -  ] [ リセット ]
```

### ステップ
1. `src/components/Counter.jsx` を作成
2. `useState` でカウント状態を管理
3. ボタンクリックで増減・リセット機能を実装
4. `App.jsx` で Counter コンポーネントを使用

**ヒント:**
```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>カウント: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      {/* 残りを実装 */}
    </div>
  );
}
```

---

## 🎯 演習2: ToDoリスト（2〜3時間）

### 目的
- リスト・配列の状態管理
- フォーム入力の扱い方
- 複数の状態を管理する

### 作るもの
```
[ 新しいタスクを入力 ] [ 追加 ]

☐ 牛乳を買う          [ 削除 ]
☐ React を勉強する     [ 削除 ]
☑ 朝ごはんを食べる     [ 削除 ]
```

### ステップ
1. `src/components/TodoList.jsx` を作成
2. タスクの配列を `useState` で管理
3. 入力フォームからタスクを追加
4. 完了チェック機能（チェックボックス）
5. 削除機能

**学ぶポイント:**
- 配列の追加: `[...todos, newTodo]`
- 配列の削除: `todos.filter()`
- 配列の更新: `todos.map()`

---

## 🎯 演習3: フォーム入力（1〜2時間）

### 目的
- 複数の入力フィールドを扱う
- バリデーション基礎
- `useEffect` の使い方（オプション）

### 作るもの
簡単なプロフィールフォーム
```
名前: [ __________ ]
年齢: [ __________ ]
自己紹介: [ ______________ ]

[ 送信 ]

--- 入力内容 ---
名前: 山田太郎
年齢: 25
自己紹介: Reactを勉強中です
```

### ステップ
1. `src/components/ProfileForm.jsx` を作成
2. 各フィールドを `useState` で管理
3. 送信ボタンで入力内容を表示
4. （オプション）簡単なバリデーション追加

---

## 🏃 開発サーバーの起動方法

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開く

---

## 📖 参考リンク

- [React公式ドキュメント（日本語）](https://ja.react.dev/)
- [useState の使い方](https://ja.react.dev/reference/react/useState)
- [イベント処理](https://ja.react.dev/learn/responding-to-events)

---

## ✅ 次のステップ

すべての演習が完了したら：
- Phase 1-2 へ進む（予定）
- または `02-nextjs-intro` でNext.jsに挑戦！

---

## 💡 Tips

- コンソールエラーが出たら、まず落ち着いてエラーメッセージを読む
- わからないことは検索するか、Claude に質問してください！
- 小さく作って、少しずつ機能を追加していく
