// A React component is a JavaScript function that returns JSX.
function Greeting() {
  return <h4>Hello! This is my first React component.</h4>;
}

export default function YourFirstComponent() {
  return (
    <div>
      <Greeting />
      <p className="hint">App renders the Greeting component inside this example.</p>
    </div>
  );
}
