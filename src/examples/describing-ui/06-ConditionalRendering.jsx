import { useState } from "react";

export default function ConditionalRendering() {
  const [isEnrolled, setIsEnrolled] = useState(true);

  return (
    <div>
      {isEnrolled ? (
        <p className="success">You are enrolled in this course.</p>
      ) : (
        <p className="notice">You are not enrolled yet.</p>
      )}
      <button onClick={() => setIsEnrolled(!isEnrolled)}>
        {isEnrolled ? "Cancel enrollment" : "Enroll"}
      </button>
    </div>
  );
}
