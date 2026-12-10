import { useState } from "react";

export default function StateMemory() {
  // useState returns the current state value and a setter function.
  const [score, setScore] = useState(0);

  return (
    <div>
      <p>Your score: <strong>{score}</strong></p>
      <button onClick={() => setScore(score + 1)}>Increase score</button>
    </div>
  );
}
