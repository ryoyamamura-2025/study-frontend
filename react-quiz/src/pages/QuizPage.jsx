import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import Button from "../components/Button/Button";
import Display from "../components/Display/Display"
import quizData from "../data/quiz"
import { ROUTES } from "./const"

export default function QuizPage() {
    const [quizIndex, setQuizIndex] = useState(0);
    const [answerLogs, setAnswerLogs] = useState([]);
    const navigation = useNavigate();
    const MAX_QUIZ_LENGTH = quizData.length;

    // クリックイベント
    const handleQlick = (clickedIndex) => {
        // 回答ログを保存
        if(clickedIndex === quizData[quizIndex].answerIndex){
            setAnswerLogs((prev) => [...prev, true]) // ...は配列にpush
        } else {
            setAnswerLogs(prev => [...prev, false]) // 引数が1つの場合は省略可能・1行で書いた場合はその値をretrunする
        }
        // クイズインデックスの更新
        setQuizIndex((prev) =>  prev + 1)
    }

    // useEffectを使って問題数を超えたら結果ページに遷移
    useEffect(() => {
        const correctNum = answerLogs.filter((answer) => {return answer === true}) // 条件が true のものだけ新しい配列に追加
        if(answerLogs.length === MAX_QUIZ_LENGTH){
            navigation(//遷移先のパスと変数stateを渡す
                ROUTES.RESULT,
                {
                    state: {
                        maxQuizLen: MAX_QUIZ_LENGTH,
                        correctNumLen: correctNum.length
                    } 
                }
            ); 
        }
    }, [answerLogs]);

    return (
        <>
            {quizData[quizIndex] && <Display>{`Q${quizIndex}. ${quizData[quizIndex].question}`}</Display>}
            {quizData[quizIndex] && quizData[quizIndex].options.map((option, index) => {
                return <Button key={`option-${index}`} onClick={() => handleQlick(index)}>{option}</Button>
            })}
        </>
    )
}
