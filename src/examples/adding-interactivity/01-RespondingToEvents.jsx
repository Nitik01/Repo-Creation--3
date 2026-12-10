import { useState } from "react";

export default function RespondingToEvents() {
  const [message, setMessage] = useState("No button clicked yet.");

  function handleClick() {
    setMessage("You clicked the button!");
  }

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
