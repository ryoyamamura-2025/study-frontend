"use client";

import Image from "next/image";
import HelloWorld from "./components/HelloWorld";
import Greeting from "./components/Greeting";
import WelcomeMessage from "./components/WelcomeMessage";
import ClickButton from "./components/ClickButton";

import { useState } from "react"

export default function Home() {
  const userName = "yamamura";
  const userAge = 25;
  const isActive = true;
  const userCity = "Tokyo";
  const userTags = ["React", "Next.js", "TypeScript"];
  const renderAdditionalInfo = () => {
    return <p style={{ color: "red" }}>Additional Info</p>;
  }

  const [message, setMessage] = useState("");  //Stateを管理 [変数, 変数を変える関数]
  const handleButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Button clicked!");
    console.log("event: ", event);

    setMessage("Button clicked!");
  }

  return (
    <div>
        <HelloWorld />
        <Greeting name="Yamamura"/>
        <WelcomeMessage
          name={userName} // Props として渡す
          age={userAge}
          isActive={isActive}
          details={{ city: userCity }}
          tags={userTags}
          renderExtra={renderAdditionalInfo}
        />
        <ClickButton onClick={handleButtonClick} label="Click me" />
        {message && <p>{message}</p>}
    </div>
  );
}
