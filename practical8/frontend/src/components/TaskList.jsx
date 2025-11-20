import React from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onUpdateStatus, onDelete }) {
  return (
    <div>
      {tasks.map(t => <TaskCard key={t._id} task={t} onUpdateStatus={onUpdateStatus} onDelete={onDelete} />)}
    </div>
  );
}
