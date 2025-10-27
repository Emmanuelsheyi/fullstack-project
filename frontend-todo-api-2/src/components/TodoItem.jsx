function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li className="todo-item">
      <span
        onClick={() => onToggle(todo.id, !todo.completed)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {todo.title}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
