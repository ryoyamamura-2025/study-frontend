interface ClickButtonProps {
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    label: string;
}

function ClickButton({ onClick, label }: ClickButtonProps) {
    return (
        <button onClick={onClick}>
            {label}
        </button>
    )
}

export default ClickButton;