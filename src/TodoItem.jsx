import React from "react";

// Conditional Styling — use inline style objects that change based on `completed`.
// Do not use CSS files or styled-components here.
// At minimum: background/border, text decoration, status label colour, button appearance.

/*
  TODO:
  - Presentational component showing todo.text and status.
  - Render two buttons: Toggle and Delete, which call onToggle(id) and onDelete(id).
  - Do not use state inside TodoItem.
*/

export default function TodoItem({ todo, onToggle, onDelete }) {
  const { id, text, completed } = todo;

  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: "10px 14px",
        borderRadius: 10,
        // TODO: conditional background and border based on completed
        backgroundColor: completed
          ? "#eaf5ef"
          : "#faf9f7",

        border: completed
          ? "1px solid #cce4d5"
          : "1px solid #e7e1da",

        borderLeft: completed
          ? "4px solid #39966b"
          : "4px solid transparent",

        transition: "all 0.2s ease"
      }}
    >
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            // TODO: conditional textDecoration and colour based on completed
            textDecoration: completed
              ? "line-through"
              : "none",

            color: completed
              ? "#649d7d"
              : "#292727",

            overflowWrap: "anywhere"
          }}
        >
          {text}
        </div>
        {/* TODO: conditional colour for the status label */}
        <div style={{
          fontSize: 12, fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          marginTop: 4,

          color: completed
            ? "#268457"
            : "#b8782c"
        }}>{completed ? "✓ Done" : "• Pending"}</div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {/* TODO: conditional button style based on completed */}
        {/* Toggle button */}
        <button style={{
          padding: "8px 14px",
          borderRadius: 6,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",

          backgroundColor: completed
            ? "#e2f2e9"
            : "#fff5e5",

          color: completed
            ? "#26784e"
            : "#99601d",

          border: completed
            ? "1px solid #b8dcca"
            : "1px solid #ebd8b9"
        }}  onClick={()=>onToggle(id)}>{completed ? "Undo" : "Toggle"}</button>
        {/* Delete button */}

        <button style={{
          padding: "8px 14px",
          borderRadius: 6,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          backgroundColor: "#fdf1f1",
          color: "#a53d3d",
          border: "1px solid #edcccc"
        }} onClick={()=>onDelete(id)}>Delete</button>
      </div>
    </div>
  );
}
