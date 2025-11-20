import React from "react";

const priorityColors = {
  low: "#47d147",
  medium: "#f7c948",
  high: "#ff9800",
  urgent: "#e53935",
};

export default function TaskCard({ task, onUpdateStatus, onDelete }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "15px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
        position: "relative",
      }}
    >
      {/* Priority dot */}
      <div
        style={{
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          background: priorityColors[task.priority],
          position: "absolute",
          top: "12px",
          right: "12px",
        }}
      ></div>

      <h3 style={{ marginBottom: "6px", color: "#222" }}>{task.title}</h3>
      <p style={{ color: "#444", marginBottom: "6px" }}>{task.description}</p>

      <p>
        <strong>Status:</strong> {task.status}
      </p>
      <p>
        <strong>Due:</strong>{" "}
        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "No due date"}
      </p>

      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <button style={btn} onClick={() => onUpdateStatus(task._id, "todo")}>
          To Do
        </button>
        <button
          style={btn}
          onClick={() => onUpdateStatus(task._id, "in-progress")}
        >
          In Progress
        </button>
        <button style={btn} onClick={() => onUpdateStatus(task._id, "done")}>
          Done
        </button>
        <button style={deleteBtn} onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

const btn = {
  background: "#eee",
  border: "none",
  padding: "8px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  ...btn,
  background: "#ff4d4d",
  color: "white",
};
