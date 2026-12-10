// This component calculates its result from its input.
// It does not mutate props, state, or an outside variable.
function DoubleNumber({ number }) {
  const result = number * 2;
  return <p>{number} multiplied by 2 is {result}.</p>;
}

export default function KeepingComponentsPure() {
  return (
    <div>
      <DoubleNumber number={3} />
      <DoubleNumber number={8} />
      <p className="hint">Same input gives the same output.</p>
    </div>
  );
}
