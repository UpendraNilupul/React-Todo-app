import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, toggleComplete, deleteTodo }) {
    return (
        <div className="todo-list">
            {todos.length === 0 ? (
                <div className="empty-state">No tasks yet. Add one above!</div>
            ) : (
                todos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        toggleComplete={toggleComplete}
                        deleteTodo={deleteTodo}
                    />
                ))
            )}
        </div>
    );
}
