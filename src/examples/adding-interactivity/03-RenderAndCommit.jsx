import { useState } from "react";

export default function RenderAndCommit() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div>
      <button onClick={() => setShowMessage(!showMessage)}>
        Toggle message
      </button>
      {showMessage && <p className="success">React rendered this message.</p>}
      <p className="hint">
        A state update causes React to render the component and commit the
        necessary changes to the screen.
      </p>
    </div>
  );
}
