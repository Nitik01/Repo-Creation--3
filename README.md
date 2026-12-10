# React Concepts — Separate Examples

This project is based on the two React Learn sections:

1. **Describing the UI**
2. **Adding Interactivity**

The uploaded `my-app.zip` was a default React + Vite starter project. Its `App.jsx` only contained the starter counter and Vite welcome screen. This version replaces that starter screen with a learning index and keeps **each concept in its own component file**.

## Run the project

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the localhost address shown by Vite, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## Important note about the earlier Windows error

Your earlier terminal showed Windows Application Control blocking a native `.node` dependency used by Rollup. That is a Windows security-policy issue, not a React component error. This project uses Vite 6 instead of the Vite 8/Rolldown setup found in the uploaded starter, but if Windows still blocks a native dependency, reinstalling packages will not override that policy. Check Windows Code Integrity / AppLocker logs or ask the device administrator to approve the development tool. Do not disable or bypass the policy.

## Project structure

```text
src/
  App.jsx
  main.jsx
  styles.css
  examples/
    describing-ui/
      01-YourFirstComponent.jsx
      02-ImportingAndExportingComponents.jsx
      03-WritingMarkupWithJSX.jsx
      04-JavaScriptInJSX.jsx
      05-PassingProps.jsx
      06-ConditionalRendering.jsx
      07-RenderingLists.jsx
      08-KeepingComponentsPure.jsx
      09-YourUIAsATree.jsx
    adding-interactivity/
      01-RespondingToEvents.jsx
      02-StateMemory.jsx
      03-RenderAndCommit.jsx
      04-StateAsSnapshot.jsx
      05-QueueingStateUpdates.jsx
      06-UpdatingObjectsInState.jsx
      07-UpdatingArraysInState.jsx
```

## How to use the examples

The page lists all 16 topics. Each topic has a short explanation and a separate live example. Read the matching `.jsx` file to see the code for that topic. The components are kept small so you can study them independently.

The import/export topic also has a separate `Greeting.jsx` file to demonstrate a named export and a default export.

## Note

These are learning examples, not a production application. The examples use simple local data and browser interactions. They are intended to help you understand the React concepts and practise changing the code.
