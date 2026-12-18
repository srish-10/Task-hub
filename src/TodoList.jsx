import React from "react";
import TodoItem from "./TodoItem";

// Conditional Styling — use inline style objects that change based on props/state.
// Do not use CSS files or styled-components here.

/*
  TODO:
  - Render the todos array as a list (<ul> with <li>).
  - For each todo, render a TodoItem and pass the todo and handler props.
*/

export default function TodoList({ todos, onToggle, onDelete }) {
  // If no todos, show a helpful message with a conditional style

  return (
    // Render the list of todos with a conditional style on each item
    <ul style={{
      paddingLeft: 0,
      listStyle: "none",
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }}>
      {/* Map over todos and render a TodoItem for each, passing the todo and handlers */}
      {
        todos.map((todo) => (
          <li key={todo.id} style={{borderRadius: 10,overflow: "hidden"}}>
            <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />

          </li>
        ))
      }
    </ul>
  );
}
