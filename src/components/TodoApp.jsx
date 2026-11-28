import { useState } from "react";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "done", label: "Completed" },
  { id: "not-done", label: "Pending" },
];

// Date.now() collides when two todos are added in the same millisecond,
// which produces duplicate React keys.
function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const completedCount = todos.filter((t) => t.done).length;

  const filteredTodos = todos.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "not-done") return !t.done;
    return true;
  });

  const trimmed = text.trim();
  const trimmedEdit = editText.trim();

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  // CREATE
  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (trimmed === "") return;
    setTodos((prev) => [...prev, { id: createId(), title: trimmed, done: false }]);
    setText("");
  }

  // UPDATE - completion state
  function toggle(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  // UPDATE - title
  function startEdit(todo) {
    setEditingId(todo.id);
    setEditText(todo.title);
  }

  function saveEdit(e) {
    e.preventDefault();
    if (trimmedEdit === "") return;
    setTodos((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, title: trimmedEdit } : t)),
    );
    cancelEdit();
  }

  // DELETE
  function remove(id) {
    // Drop the edit draft too, or it would point at a todo that no longer exists.
    if (editingId === id) cancelEdit();
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function changeFilter(next) {
    // An open editor can be filtered out of view; don't strand its draft.
    cancelEdit();
    setFilter(next);
  }

  // Distinguish "nothing added yet" from "nothing matches the active filter".
  let emptyMessage = null;
  if (todos.length === 0) {
    emptyMessage = "Nothing to do yet!";
  } else if (filteredTodos.length === 0) {
    emptyMessage = "No todos match this filter.";
  }

  return (
    <div className="todo-app">
      <h2>My Todos</h2>
      <p className="summary">
        {completedCount} of {todos.length} done
      </p>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What to do?"
          aria-label="New todo"
        />
        <button type="submit" disabled={trimmed === ""}>
          Add
        </button>
      </form>

      <div className="filters" role="group" aria-label="Filter todos">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={filter === f.id ? "filter is-active" : "filter"}
            aria-pressed={filter === f.id}
            onClick={() => changeFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {emptyMessage ? (
        <p className="empty">{emptyMessage}</p>
      ) : (
        <ul>
          {filteredTodos.map((t) =>
            editingId === t.id ? (
              <li key={t.id}>
                <form className="edit-form" onSubmit={saveEdit}>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") cancelEdit();
                    }}
                    aria-label="Edit todo"
                    autoFocus
                  />
                  <button type="submit" disabled={trimmedEdit === ""}>
                    Save
                  </button>
                  <button type="button" onClick={cancelEdit}>
                    Cancel
                  </button>
                </form>
              </li>
            ) : (
              <li key={t.id}>
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle(t.id)}
                  />
                  <span className={t.done ? "todo-title is-done" : "todo-title"}>
                    {t.title}
                  </span>
                </label>
                <span className={t.done ? "status is-done" : "status"}>
                  {t.done ? "Completed" : "Pending"}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit(t)}
                  aria-label={`Edit ${t.title}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(t.id)}
                  aria-label={`Delete ${t.title}`}
                >
                  Delete
                </button>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
}

export default TodoApp;
