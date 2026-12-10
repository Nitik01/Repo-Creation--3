import { useState } from "react";

export default function StateAsSnapshot() {
  const [number, setNumber] = useState(0);

  function handleClick() {
    setNumber(number + 1);
    // `number` is still the value from this render inside this handler.
    alert(`The handler sees the previous snapshot: ${number}`);
  }

  return (
    <div>
      <p>Rendered number: <strong>{number}</strong></p>
      <button onClick={handleClick}>Increase and show snapshot</button>
      <p className="hint">After the alert, notice that the screen shows the new value.</p>
    </div>
  );
}
