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