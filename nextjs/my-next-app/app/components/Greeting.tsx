// Props 
interface GreetingProps {
    name: string;
    message?: string;
}

function Greeting ({ name, message = "Hello"}: GreetingProps) {
    return (
        <div>
            <h1>{`${message}, ${name}!`}</h1>
            <p>こんにちは</p>
        </div>
    )
}

export default Greeting;