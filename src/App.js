import './App.css';
import { useRef, useState, useEffect } from 'react';

function App() {
  const inputRef = useRef();

  // ✅ نحمل من localStorage مرة واحدة فقط
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ نحفظ في localStorage كلما تغيّر todos
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTask = () => {
    const text = inputRef.current.value.trim();
    if (!text) return;
    const newItem = { text, completed: false };
    setTodos((prev) => [...prev, newItem]);
    inputRef.current.value = '';
  };

  const handleToggleComplete = (index) => {
    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
  };

  const handleDelete = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  const handleClearAll = () => {
    if (window.confirm('هل أنت متأكد من حذف جميع المهام؟')) {
      setTodos([]);
    }
  };

  return (
    <div className="app">
      <h2>📝 To Do List</h2>
      <div className="todo-container">
        <ul>
          {todos.length === 0 && <p>لا توجد مهام حالياً ✨</p>}
          {todos.map((todo, index) => (
            <li key={index} className={todo.completed ? 'done' : ''}>
              <span onClick={() => handleToggleComplete(index)}>
                {todo.text}
              </span>
              <button className="delete-btn" onClick={() => handleDelete(index)}>
                🗑️
              </button>
            </li>
          ))}
        </ul>
        <div className="input-area">
          <input ref={inputRef} placeholder="Enter item..." />
          <button onClick={handleAddTask}>Add Task</button>
          {todos.length > 0 && (
            <button className="clear-btn" onClick={handleClearAll}>
              Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
