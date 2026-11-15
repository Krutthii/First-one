import Counter from "./components/Counter";

function App() {
  const name = "Kruthi";
  return (
    <div>
      <h1>Hello {name}!</h1>
      <p>2 + 2 = {2 + 2}</p>
      <Counter />
    </div>
  );
}

export default App;