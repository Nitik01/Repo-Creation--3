// Named export: import { greetingMessage } from "./Greeting".
export const greetingMessage = "Hello from a named export!";

// Default export: import GreetingMessage from "./Greeting".
export default function GreetingMessage() {
  return <p>{greetingMessage}</p>;
}
