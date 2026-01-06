# Study FRONTNED
HTML/CSS/JavaScriptの勉強用リポジトリ  
参考書籍は「[はじめてさわる JavaScript](https://www.amazon.co.jp/%E3%81%AF%E3%81%98%E3%82%81%E3%81%A6%E3%81%95%E3%82%8F%E3%82%8BJavaScript-%E4%B8%89%E5%A5%BD%E3%82%A2%E3%82%AD/dp/B0C91XFRKZ)」、「[これから学ぶ HTML/CSS](https://book.impress.co.jp/books/1118101065)」、「[これから学ぶ JavaScript](https://book.impress.co.jp/books/1117101136)」

## はじめてさわる JavaSript

### リンク集
- [天気アプリ Web ページ本体](https://javascript-book-weather-app.netlify.app/)
- [ダウンロードリンク](https://monotein-books.netlify.app/files/js-weather-book/)
- [Weather API](https://www.weatherapi.com)

## 参考
- 以下の Visual Studio Code の拡張機能を追加
    - Auto Rename Tag
    - HTML CSS Support
    - LIve Server

# React
参考動画：[世界一簡単なReact講座]](https://www.youtube.com/watch?v=TgU-FT2WdS4)を元に実装

Vite での環境構築
```
npm create vite@latest
npm install react-router-dom # ルーターのインストール
```

`eslint.config.js`の ruleに以下のように追記
```json
...
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'no-undef': "error", // 未定義のファイル
      "no-console": "warn", // 定義したけど未使用
      "react/prop-types": "off" // React特有の型定義（TypeScript使うなら不要）
    },
```

## クイズアプリ作成
簡単なクイズアプリのUIを作成してみる

### ページ一覧
1. TOPページ
2. クイズページ
3. 結果ページ

### 機能一覧
1. TOPページ
- ボタン：押したらクイズページを遷移

2. クイズページ
- 問題文を表示
- 選択肢を表示
- 押したら…
  1. 正誤判定を行い、記録しておく
  2-1. 問題文がまだあれば次の問題文を表示
  2-2. 問題文がもうなければ結果ページを遷移

3. 結果ページ
- 表示までの演出（カーテンコール）を1~2秒表示させて非表示
- クラッカー演出
- 問題総数と正解数を取得し、表示

### 手順
1. ページコンポーネントを作成
  - `react-quiz/src/pages/xxxPage.jsx`を作成。`rfc`で雛形を作成

2. ページの切り替え
  - パッケージインストール：`npm install react-router-dom`
  - `react-quiz/src/pages/const.js`を作成しルートパスを設定
  - `App.jsx` にルーティングを設定

3. TOPページの作成
  - `HomePage.jsx`に`Link`タグの`to`属性でパスを設定

4. クイズページの作成  

    4-1. クイズデータの用意  
    - `react-quiz/src/data`内に配列で定義
      
    4-2. クイズの表示  
    - `react-quiz/src/components/Display`ディレクトリを作成して作業し、`Quiz.jsx`でインポートして表示
    - PropsでchildrenをDisplayコンポーネントで受け取る  

    4-3. 選択肢のボタンの作成  
    - `react-quiz/src/components/Button`ディレクトリを作成して作業し、`Quiz.jsx`でインポートして表示
    - `.map()`を利用してループ処理
    - `onClick`のPorpを渡してクリックイベントを追加  

5. 正誤判定ロジック
  - useStateを使って現在のクイズインデックスと回答ログを記録・更新する
  - `setXXXX()`の引数には現在のstateの値が入る
  - `useEffect`で問題数を超えたらページ遷移（副次的効果）→ 結果ページに`useNavigate()`で遷移
  - 問題数の最大値が存在しない場合のエラー回避のための条件付きレンダリング

6. 結果ページの実装
  - `useLocation()`で`useNavigate()`からstateを受け取る
  - ライブラリの利用（`react-confetti`）

7. カーテンコール（待機画面）
  - Loadingコンポーネントを最前面に表示し、`useEffect()`とPropsを使って一定時間経過後にコンポーネントを非表示にする

# Next.js

Next.jsプロジェクトの開始
```bash
npx create-next-app@latest my-next-app
```

`create-next-app`がNext.jsの公式CLIコマンド

```
.
└── my-next-app             # プロジェクトディレクトリ
    ├── README.md           
    ├── app                 # アプリケーションファイル
    ├── eslint.config.mjs   # ESLint設定ファイル
    ├── next-env.d.ts       # Next.js環境変数定義ファイル
    ├── next.config.ts      # Next.js設定ファイル
    ├── node_modules        # Nodeモジュール
    ├── package-lock.json   # パッケージロックファイル
    ├── package.json        # パッケージ情報
    ├── postcss.config.mjs  # PostCSS設定ファイル
    ├── public              # 静的ファイル
    └── tsconfig.json       # TypeScript設定ファイル
```

layout.tsxがページ全体の共通レイアウト、page.tsxがルートページのコンポーネント  
JSXをUIのコンポーネントとして関数の返り値にして、親要素から呼び出すことでUIをブロックのように組み立てられる  
コンポーネントは `import HelloWorld from './components/HelloWorld'` と記述して呼び出せる  
親要素内で以下のようにして配置する
```
<div>
  <HelloWorld message=`挨拶: {message}`/>
</div
```
親要素から子コンポーネントに変数を渡すことができる  

開発用サーバーの実行
```bash
npm run dev
```