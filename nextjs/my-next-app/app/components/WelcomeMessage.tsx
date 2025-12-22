import { JSX } from "react";

// コンポーネントに渡すデータ型定義 Props
interface WelcomeMessageProps {
    name: string;
    age: number;
    isActive: boolean;
    details: { city: string; }; //オブジェクト
    tags: string[]; //配列
    renderExtra?: () => JSX.Element; //関数 
}

function WelcomeMessage ({
    name,
    age,
    isActive,
    details,
    tags,
    renderExtra,
}: WelcomeMessageProps) {
    return (
        <div>
            <h2>Welcome {name}! ({age} years old)</h2>
            {isActive ? <p>Status: Active</p>: <p>Status: Inactive</p>}
            <p>City: {details.city}</p>
            <p>Tags: {tags.join(', ')}</p>

            {/* renderExtraが渡されなかったら描画しない */}
            {renderExtra && renderExtra()} 
        </div>
    )
}

export default WelcomeMessage;