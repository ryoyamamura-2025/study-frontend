import reactLogo from "../assets/react.svg"
import styles from "./Button.module.css" // モジュールとして読み込み→classNameで利用


function Buntton(props) {

    // props 親から子にデータを渡す
    // console.log(props)
    const { type, disabled, children, onClick } = props; // children は特別なpropで親から要素を渡せる
    
    // コンポーネント
    return (            
        <button className={styles.button} type={type} disabled={disabled} onClick={onClick}>
            <img src={reactLogo} alt="logo" />
            {children}
        </button>
    )
}

export default Buntton;