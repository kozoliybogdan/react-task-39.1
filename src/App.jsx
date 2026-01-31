import StatefulComponent from "./components/StatefulComponent"
import StatelessComponent from "./components/StatelessComponent"
import ClassComponent from "./components/ClassComponent"
import "./index.css"

export default function App() {
  return (
    <div className="app">
      <h1>Task 39.1 — Stateful & Stateless</h1>

      <StatefulComponent />

      <StatelessComponent
        title="Props example"
        text="Цей компонент не має стану. Показує дані, які отримує через props."
      />

      <ClassComponent />
    </div>
  )
}