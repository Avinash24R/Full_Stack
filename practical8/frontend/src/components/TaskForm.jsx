import React, { useState, useEffect } from "react";

export default function TaskForm({ onSave, initial }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    assignedTo: "",
    startDate: "",
    endDate: "",
  });

  useEffect(() => {
    if (initial) setForm({ ...form, ...initial });
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      startDate: form.startDate || null,
      endDate: form.endDate || null,
      dueDate: form.dueDate || null,
    };

    onSave(payload);

    setForm({
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
      assignedTo: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>Add New Task</h2>

      <form onSubmit={submit}>
        <input
          required
          placeholder="Task Title"
          value={form.title}
          style={inputStyle}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          style={textareaStyle}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <label style={labelStyle}>Priority</label>
        <select
          value={form.priority}
          style={selectStyle}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>

        <label style={labelStyle}>Due Date</label>
        <input
          type="date"
          value={form.dueDate}
          style={inputStyle}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <label style={labelStyle}>Timeline</label>
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="date"
            style={{ ...inputStyle, flex: 1 }}
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          />
          <input
            type="date"
            style={{ ...inputStyle, flex: 1 }}
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
          />
        </div>

        <button type="submit" style={submitBtnStyle}>
          Save Task
        </button>
      </form>
    </div>
  );
}

/* INLINE STYLES */
const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const textareaStyle = {
  width: "100%",
  padding: "10px",
  height: "80px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
  margin: "10px 0",
};

const selectStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "10px",
  fontSize: "16px",
};

const labelStyle = {
  marginTop: "10px",
  fontWeight: "bold",
  display: "block",
};

const submitBtnStyle = {
  background: "#007bff",
  padding: "12px 18px",
  border: "none",
  borderRadius: "8px",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "15px",
  fontSize: "16px",
  width: "100%",
};
