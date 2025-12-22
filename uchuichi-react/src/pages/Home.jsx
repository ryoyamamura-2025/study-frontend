import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <h1>Home</h1>
            <Link to="/sample">sample</Link><br />
            <Link to="/count" target="_blank">count</Link>
        </>
    )
}

export default Home;