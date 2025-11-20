import React from 'react';

export default function FilterBar({ onFilter }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <select onChange={e => onFilter({ status: e.target.value || undefined })}>
        <option value="">All Statuses</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
        <option value="canceled">Canceled</option>
      </select>

      <select onChange={e => onFilter({ priority: e.target.value || undefined })} style={{ marginLeft: 8 }}>
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="urgent">Urgent</option>
      </select>
    </div>
  );
}
