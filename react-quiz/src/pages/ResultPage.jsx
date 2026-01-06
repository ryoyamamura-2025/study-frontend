import { Link, useLocation } from "react-router-dom"
import { ROUTES } from "./const";
import Result from "../components/Result/Result";
import Loading from "../components/Loading/Loading";
import { useState, useEffect } from "react";

export default function ResultPage() {
    const [active, setActive] = useState(false); // Loadingのコントロール用
    const location = useLocation(); // stateを受け取る
    const maxQuizLen = location.state.maxQuizLen
    const correctNumLen = location.state.correctNumLen

    useEffect(() => {
      setTimeout(() => setActive(true), 3000) // falseからtrueにする
    }, []) // 画面読み込み時にのみこのeffectは実行される

  return (
    <>
      <Loading active={active}/>
      <h1>Result</h1>
      <Result maxQuizLen={maxQuizLen} correctNumLen={correctNumLen}/>
      <br />
      <Link to={ROUTES.QUIZ}>もう一度挑戦する</Link>
    </>
  )
}
