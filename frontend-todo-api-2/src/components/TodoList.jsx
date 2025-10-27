import React, { useState } from "react";
import "./TodoList.css";
function TodoList({ todos, deleteTodo, toggleComplete, updateTodo }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
    setEditDesc(todo.description || "");
  };

  const saveEdit = () => {
    updateTodo(editId, { title: editTitle, description: editDesc });
    setEditId(null);
    setEditTitle("");
    setEditDesc("");
  };

  return (
    <div>
      {todos.length === 0 ? (
        <p>No todos yet.</p>
      ) : (
        todos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            {editId === todo.id ? (
              <div className="todo-edit">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  type="text"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
                <button className="save-btn" onClick={saveEdit}>Save</button>
                <button className="cancel-btn" onClick={() => setEditId(null)}>Cancel</button>
              </div>
            ) : (
              <div>
                <span
                  onClick={() => toggleComplete(todo)}
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "pointer",
                    display: "block",
                  }}
                >
                  {todo.title}
                </span>
                <p className="todo-desc">
                  {todo.description || "No description"}
                </p>
                <div className="todo-actions">
                  <button className="edit-btn" onClick={() => startEdit(todo)}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;
