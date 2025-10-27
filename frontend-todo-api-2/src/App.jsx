import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import api from "./api/api";
import "./App.css";


function App() {
  const [todos, setTodos] = useState([]);

  // Fetch all todos from backend
  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  };

  // Add new todo
  const addTodo = async (todoData) => {
    try {
      const res = await api.post("/todos", todoData);
      setTodos([...todos, res.data]);
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // Toggle completed
  const toggleTodo = async (id, completed) => {
    try {
      const todo = todos.find((t) => t.id === id);
      const res = await api.put(`/todos/${id}`, {
        title: todo.title,
        completed,
      });
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // update todo

  const updateTodo = async (id, data) => {
    try {
      const res = await api.put(`/todos/${id}`, data);
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };


  const toggleComplete = async (todo) => {
    try {
      const updatedTodo = { ...todo, completed: !todo.completed };
      const res = await api.put(`/todos/${todo.id}`, updatedTodo);
      setTodos(todos.map((t) => (t.id === todo.id ? res.data : t)));
    } catch (err) {
      console.error("Error toggling complete:", err);
    }
  };


  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        updateTodo={updateTodo}
      />
    </div>
  );
}

export default App;
