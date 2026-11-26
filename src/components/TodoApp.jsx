import { useState } from "react";
function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  function handleSubmit(e) {
    e.preventDefault();               // stop the page from reloading
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), title: text, done: false }]);
    setText("");
  }
   function toggle(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  function remove(id) {
    setTodos(todos.filter(t => t.id !== id));
  }
  return (
    <div>
      <h2>My Todos</h2>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={e => setText(e.target.value)}
               placeholder="What to do?" />
        <button type="submit">Add</button>
      </form>
   {todos.length === 0 && <p>Nothing to do yet!</p>}
      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <span onClick={() => toggle(t.id)}
                  style={{ textDecoration: t.done ? "line-through" : "none" }}>
              {t.title}
            </span>
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TodoApp;