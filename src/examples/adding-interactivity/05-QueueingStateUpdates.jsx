import { useState } from "react";

export default function QueueingStateUpdates() {
  const [number, setNumber] = useState(0);

  function addThree() {
    // Each updater receives the result of the previous updater.
    setNumber((current) => current + 1);
    setNumber((current) => current + 1);
    setNumber((current) => current + 1);
  }

  return (
    <div>
      <p>Number: <strong>{number}</strong></p>
      <button onClick={addThree}>Add 3</button>
      <button className="secondary" onClick={() => setNumber(0)}>Reset</button>
    </div>
  );
}
