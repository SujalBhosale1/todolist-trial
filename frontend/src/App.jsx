import React, { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await API.get("/");
      setTodos(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching todos");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return alert("Enter title");

    try {
      await API.post("/", { title });
      setTitle("");
      fetchTodos();
    } catch (error) {
      alert("Error adding todo");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchTodos();
    } catch (error) {
      alert("Error deleting");
    }
  };

  const toggleStatus = async (id, status) => {
    try {
      await API.patch(`/${id}/status`, {
        status: status === "pending" ? "completed" : "pending",
      });
      fetchTodos();
    } catch (error) {
      alert("Error updating status");
    }
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      {/* INPUT SECTION */}
      <div className="input-box">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {/* LOADING */}
      {loading && <p className="loading">Loading...</p>}

      {/* LIST */}
      <div className="todo-list">
        {todos.length === 0 && <p>No tasks yet</p>}

        {todos.map((todo) => (
          <div className="todo-item" key={todo._id}>
            <div className="todo-text">
              <span className={todo.status === "completed" ? "completed" : ""}>
                {todo.title}
              </span>
              <small>{todo.status}</small>
            </div>

            <div className="actions">
              <button
                className="toggle"
                onClick={() => toggleStatus(todo._id, todo.status)}
              >
                ✓
              </button>

              <button
                className="delete"
                onClick={() => deleteTodo(todo._id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;