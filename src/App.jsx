import Counter from "./components/Counter";
import Card from "./components/Card";
import TodoApp from "./components/TodoApp";

function App() {
  const name = "Kruthi";
  return (
    <div>
      <h1>Hello {name}!</h1>
      <p>2 + 2 = {2 + 2}</p>
      <Counter />
      <Card title="React" text="A library for building UI" />
      <Card title="Vite" text="A fast build tool" />
      <TodoApp />
    </div>
  );
}

export default App;