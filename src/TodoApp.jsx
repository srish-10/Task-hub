import React, { useState, useEffect } from "react";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";

// CSS Module — add your styles in TodoApp.module.css and import below
import styles from "./TodoApp.module.css";

/*
  TODO:
  - Implement TodoApp which:
    * Declares todos state and initializes with two sample todos.
    * Implements handlers: handleAdd(text), handleToggle(id), handleDelete(id)
      — Use immutable updates and setter callback when appropriate.
    * Uses useEffect to update document.title to `TaskHub ({n})` whenever todos.length changes.
    * Passes todos and handlers down to TodoList and AddTodo.
*/

let nextId = 3;

export default function TodoApp() {
  // state: todos

  const initialState=[{
    id:1,
    text:"Buy groceries",
    completed:false
  },{
    id:2,
    text:"Read a chapter",
    completed:true
  }]

  const [todos, setTodos] = useState(initialState);

  useEffect(()=>{
    document.title = `TaskHub (${todos.length})`;
  },[todos.length])


  // TODO: implement handlers and effect
  const handleAdd = (text) => {
    const newTodo = {
      id: nextId++,
      text,
      completed: false
    }

    setTodos((prevTodos) => [...prevTodos, newTodo]);

   
  }

  const handleToggle = (id) => {

    setTodos((prevTodos) => prevTodos.map((todo) => todo.id == id ? { ...todo, completed: !todo.completed } : todo))
  }

  const handleDelete=(id)=>{
    setTodos((prevTodos)=>prevTodos.filter((todo)=>todo.id !== id))
  }

  return (
    // Apply styles via CSS Module classes (styles.section, styles.heading, etc.)
    <section>
      <h2 className={styles.heading}>Todos</h2>
      {/* AddTodo should call onAdd */}
      <AddTodo  onAdd={handleAdd} />
      <div className={styles.listContainer}>
        {/* TodoList receives todos, onToggle and onDelete */}
        <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      </div>
    </section>
  );
}
