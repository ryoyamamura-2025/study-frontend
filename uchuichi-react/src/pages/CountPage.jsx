import Button from "../components/Button";
import Display from "../components/Display/Display";
import { useState } from "react"
import { useEffect } from "react"

function CountPage() {

  const [count, setCount] = useState(0);

  // ロジック
  const handleClick = () => {
      setCount(count + 1)
  }

  // 副作用の定義
  useEffect(() => {
      if(count > 15){
          setCount(0)
      }
  }, [count]) // 第2引数に変化があったときに第一引数の処理が起こる（第2引数を空煮すると読込時のみ1回だけ実行）

  return (
    <>
      <h1>Hello World</h1>
      <Button type="submit" disabled={false} onClick={handleClick}>
      </Button>
      <Display count={count} />
    </>
  )
}

export default CountPage;