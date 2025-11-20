import React, { useEffect, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/tasks';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import FilterBar from './FilterBar';
import TimelineView from './TimelineView';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({});

  const load = async (params = {}) => {
    const data = await fetchTasks(params);
    setTasks(data);
  };

  useEffect(() => { load(filters); }, [filters]);

  const handleSave = async (payload) => {
    await createTask(payload);
    load(filters);
  };

  const handleUpdateStatus = async (id, status) => {
    await updateTask(id, { status });
    load(filters);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    load(filters);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Dashboard</h1>

      <TaskForm onSave={handleSave} />

      <FilterBar onFilter={(f) => setFilters(prev => ({ ...prev, ...f }))} />

      <h2>Tasks</h2>
      <TaskList tasks={tasks} onUpdateStatus={handleUpdateStatus} onDelete={handleDelete} />

      <h2>Timeline</h2>
      <TimelineView tasks={tasks} />
    </div>
  );
}
