import React from "react";

function TodoItem({ todo, deleteTodo, toggleComplete, startEdit }) {
  return (
    <div className="todo-item">
      <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
        {todo.text}
      </span>

      <div className="todo-actions">
        <button className="status-btn" onClick={() => toggleComplete && toggleComplete(todo)}>
          {todo.completed ? "Undo" : "Complete"}
        </button>

        <button className="edit-btn" onClick={() => startEdit && startEdit(todo)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => deleteTodo && deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;