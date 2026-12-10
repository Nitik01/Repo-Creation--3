export default function WritingMarkupWithJSX() {
  // JSX uses className instead of class and all tags must be closed.
  return (
    <div className="mini-profile">
      <h4>Student Profile</h4>
      <img
        src="https://placehold.co/64x64"
        alt="Simple placeholder profile"
        width="64"
        height="64"
      />
      <p>This markup is written using JSX.</p>
    </div>
  );
}
