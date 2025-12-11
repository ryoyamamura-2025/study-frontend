import './App.css'
import Counter from './components/Counter'

/**
 * React 基礎学習用アプリ
 *
 * Phase 1: React基礎
 * - 演習1: カウンターアプリ（Counter.jsx）
 * - 演習2: ToDoリスト（これから作成）
 * - 演習3: フォーム入力（これから作成）
 */
function App() {
  return (
    <div className="App">
      <h1>React 基礎学習 🚀</h1>
      <p style={{ color: '#888', marginBottom: '30px' }}>
        演習を進めて、Reactの基本を身につけましょう！
      </p>

      {/* 演習1: カウンターアプリ */}
      <Counter />

      {/* 演習2: ToDoリスト - これから実装 */}
      {/* <TodoList /> */}

      {/* 演習3: フォーム入力 - これから実装 */}
      {/* <ProfileForm /> */}
    </div>
  )
}

export default App
