# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# React Fundamentals – Conceptual Understanding

### 1. What is React, and why do we use it instead of manually updating the DOM for every UI change?
React is a JavaScript library used to build user interfaces. It makes UI updates easier by automatically updating the required parts of the DOM when data changes, instead of manually changing elements.

### 2. What is a Single Page Application? How is it different from a traditional multi-page application?
A Single Page Application (SPA) loads one main HTML page and updates its content without reloading the entire page. In a traditional multi-page application, navigating to another page usually requires loading a new HTML page from the server.

### 3. Does using React automatically mean an application is an SPA? Explain briefly.
No, using React does not automatically make an application an SPA. React can also be used to build individual parts of a traditional website or multi-page application.

### 4. What is the purpose of the root element, createRoot() and root.render()?
The root element is the HTML element where the React application is displayed. `createRoot()` creates a React root for that element, and `root.render()` displays the React components inside it.

```jsx
const root = createRoot(document.getElementById('root'))
root.render(<App />)
```

### 5. What is JSX? Mention two differences between JSX and HTML.
JSX is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript.
- In JSX, we use `className` instead of `class`.
- JSX elements must be properly closed, for example, `<img />`.

### 6. What is the difference between props and state?
Props are data passed from a parent component to a child component, and they are read-only. State is data managed inside a component that can change based on user actions or other updates.

### 7. What happens when a state setter is called? Does every re-render necessarily change the DOM?
When a state setter is called, React schedules an update and re-renders the component with the new state. Every re-render does not necessarily change the DOM because React updates only the parts that need changes.

### 8. What are the mounting, updating and unmounting phases?
- **Mounting:** When a component is created and added to the DOM.
- **Updating:** When a component re-renders because its props or state change.
- **Unmounting:** When a component is removed from the DOM.

### 9. What is the difference between the render phase and the commit phase?
The render phase is when React calculates what changes are needed in the UI. The commit phase is when React applies the required changes to the DOM.

### 10. Why do we use keys when rendering lists?
Keys help React uniquely identify each item in a list. They help React track items efficiently when they are added, removed or reordered.

### 11. What is useEffect? What does its dependency array control?
`useEffect` is a React Hook used to perform side effects such as fetching data, setting timers or subscribing to events. Its dependency array controls when the effect runs:
- No dependency array: Runs after every render.
- Empty array `[]`: Runs after the component mounts.
- With dependencies: Runs when a dependency changes.

### 12. Why is cleanup required for timers or subscriptions?
Cleanup is used to stop timers, remove event listeners or unsubscribe from subscriptions when they are no longer needed. It helps prevent memory leaks and unwanted background operations.

### 13. What is prop drilling, and how can useContext help?
Prop drilling means passing data through multiple components just to reach a deeply nested component. `useContext` allows components to access shared data directly without passing it through every intermediate component.

### 14. Name the Rules of Hooks. Briefly explain the purpose of useRef and useReducer.
**Rules of Hooks:**
- Call Hooks only at the top level, not inside loops, conditions or nested functions.
- Call Hooks only inside React function components or custom Hooks.

`useRef` stores a value between renders without causing a re-render when updated. `useReducer` manages complex state using a reducer function and actions.

### 15. What is Vite, and why do we use it to create a React project?
Vite is a frontend build tool used to create and run modern web applications. It provides a fast development server, quick updates and an optimized production build.

### 16. What is a controlled input, and why do we use one?
A controlled input is a form element whose value is managed by React state. We use it to control user input, validate data and keep the UI synchronized with the application state.