// This file imports a default component and a named value from another file.
import GreetingMessage, { greetingMessage } from "./Greeting";

export default function ImportingAndExportingComponents() {
  return (
    <div>
      <GreetingMessage />
      <p className="hint">Named export value: {greetingMessage}</p>
    </div>
  );
}
