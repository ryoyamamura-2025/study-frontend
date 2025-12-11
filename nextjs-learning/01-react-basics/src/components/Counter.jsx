import { useState } from 'react';

/**
 * 演習1: カウンターアプリ
 *
 * やること：
 * 1. useState でカウントの状態を管理する
 * 2. + ボタンでカウントを1増やす
 * 3. - ボタンでカウントを1減らす
 * 4. リセットボタンでカウントを0に戻す
 */
function Counter() {
  // TODO: useState を使ってカウントの状態を管理する
  // ヒント: const [count, setCount] = useState(0);
  const [count, setCount] = useState(0);

  return (
    <div style={{
      padding: '20px',
      border: '2px solid #333',
      borderRadius: '8px',
      maxWidth: '300px',
      margin: '20px auto',
      textAlign: 'center'
    }}>
      <h2>カウンターアプリ</h2>

      {/* カウントを表示 */}
      <p style={{ fontSize: '24px', margin: '20px 0' }}>
        カウント: <strong>{count}</strong>
      </p>

      {/* ボタン群 */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        {/* TODO: + ボタン - count を1増やす */}
        <button
          onClick={() => setCount(count + 1)}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          +
        </button>

        {/* TODO: - ボタン - count を1減らす */}
        <button
          onClick={() => setCount(count - 1)}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          -
        </button>

        {/* TODO: リセットボタン - count を0に戻す */}
        <button
          onClick={() => setCount(0)}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          リセット
        </button>
      </div>

      {/* チャレンジ: カウントが10以上なら「すごい！」と表示してみよう */}
      {count >= 10 && (
        <p style={{ color: 'green', marginTop: '15px' }}>🎉 すごい！</p>
      )}
    </div>
  );
}

export default Counter;
