import React from 'react';

export default function TodoItem({ todo, toggleComplete, deleteTodo }) {
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content" onClick={() => toggleComplete(todo.id)}>
                <div className="checkbox">
                    {todo.completed && <span>✓</span>}
                </div>
                <span className="todo-text">{todo.text}</span>
            </div>
            <button onClick={() => deleteTodo(todo.id)} className="delete-button">
                Delete
            </button>
        </div>
    );
}
