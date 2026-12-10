import Section from "./components/Section";

import YourFirstComponent from "./examples/describing-ui/01-YourFirstComponent";
import ImportingAndExportingComponents from "./examples/describing-ui/02-ImportingAndExportingComponents";
import WritingMarkupWithJSX from "./examples/describing-ui/03-WritingMarkupWithJSX";
import JavaScriptInJSX from "./examples/describing-ui/04-JavaScriptInJSX";
import PassingProps from "./examples/describing-ui/05-PassingProps";
import ConditionalRendering from "./examples/describing-ui/06-ConditionalRendering";
import RenderingLists from "./examples/describing-ui/07-RenderingLists";
import KeepingComponentsPure from "./examples/describing-ui/08-KeepingComponentsPure";
import YourUIAsATree from "./examples/describing-ui/09-YourUIAsATree";

import RespondingToEvents from "./examples/adding-interactivity/01-RespondingToEvents";
import StateMemory from "./examples/adding-interactivity/02-StateMemory";
import RenderAndCommit from "./examples/adding-interactivity/03-RenderAndCommit";
import StateAsSnapshot from "./examples/adding-interactivity/04-StateAsSnapshot";
import QueueingStateUpdates from "./examples/adding-interactivity/05-QueueingStateUpdates";
import UpdatingObjectsInState from "./examples/adding-interactivity/06-UpdatingObjectsInState";
import UpdatingArraysInState from "./examples/adding-interactivity/07-UpdatingArraysInState";

const describingUI = [
  {
    title: "1. Your First Component",
    description: "A component is a JavaScript function that returns JSX.",
    Component: YourFirstComponent
  },
  {
    title: "2. Importing and Exporting Components",
    description: "Export a component from one file and import it into another.",
    Component: ImportingAndExportingComponents
  },
  {
    title: "3. Writing Markup with JSX",
    description: "JSX lets you write HTML-like markup inside JavaScript.",
    Component: WritingMarkupWithJSX
  },
  {
    title: "4. JavaScript in JSX with Curly Braces",
    description: "Use curly braces to insert JavaScript expressions into JSX.",
    Component: JavaScriptInJSX
  },
  {
    title: "5. Passing Props to a Component",
    description: "Props pass information from a parent component to a child.",
    Component: PassingProps
  },
  {
    title: "6. Conditional Rendering",
    description: "Show different JSX depending on a condition.",
    Component: ConditionalRendering
  },
  {
    title: "7. Rendering Lists",
    description: "Use map() to display arrays and give each item a stable key.",
    Component: RenderingLists
  },
  {
    title: "8. Keeping Components Pure",
    description: "A pure component returns the same UI for the same inputs.",
    Component: KeepingComponentsPure
  },
  {
    title: "9. Your UI as a Tree",
    description: "React components can be nested to form a component tree.",
    Component: YourUIAsATree
  }
];

const addingInteractivity = [
  {
    title: "1. Responding to Events",
    description: "Event handlers run in response to actions such as clicks.",
    Component: RespondingToEvents
  },
  {
    title: "2. State: A Component's Memory",
    description: "useState lets a component remember information between renders.",
    Component: StateMemory
  },
  {
    title: "3. Render and Commit",
    description: "React renders a result and then commits necessary DOM changes.",
    Component: RenderAndCommit
  },
  {
    title: "4. State as a Snapshot",
    description: "A handler sees the state value from the render that created it.",
    Component: StateAsSnapshot
  },
  {
    title: "5. Queueing a Series of State Updates",
    description: "Updater functions are processed in sequence.",
    Component: QueueingStateUpdates
  },
  {
    title: "6. Updating Objects in State",
    description: "Create a new object instead of mutating the existing state object.",
    Component: UpdatingObjectsInState
  },
  {
    title: "7. Updating Arrays in State",
    description: "Use methods such as map(), filter(), and spread to create new arrays.",
    Component: UpdatingArraysInState
  }
];

function ExampleSection({ items }) {
  return items.map(({ title, description, Component }) => (
    <Section key={title} title={title} description={description}>
      <Component />
    </Section>
  ));
}

export default function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">REACT LEARNING PRACTICE</p>
        <h1>React Concepts</h1>
        <p>
          Each topic has its own small example. Try the controls and read the
          matching source file in the <code>src/examples</code> folder.
        </p>
        <div className="summary">
          <span>9 UI concepts</span>
          <span>7 interactivity concepts</span>
          <span>16 separate examples</span>
        </div>
      </header>

      <section>
        <div className="group-heading">
          <h2>Part 1: Describing the UI</h2>
          <p>Learn how to create and organize what React displays.</p>
        </div>
        <ExampleSection items={describingUI} />
      </section>

      <section>
        <div className="group-heading">
          <h2>Part 2: Adding Interactivity</h2>
          <p>Learn how users interact with a component and how its data changes.</p>
        </div>
        <ExampleSection items={addingInteractivity} />
      </section>

    </main>
  );
}
