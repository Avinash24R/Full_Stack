import React from "react";
import { Chart } from "react-google-charts";

export default function TimelineView({ tasks }) {
  // Filter only tasks with valid dates
  const rows = tasks
    .filter((t) => t.startDate && t.endDate) 
    .filter((t) => !isNaN(new Date(t.startDate)) && !isNaN(new Date(t.endDate)))
    .map((t) => [
      t._id,
      t.title,
      t.priority,
      new Date(t.startDate),
      new Date(t.endDate),
      null,
      t.status === "done" ? 100 : 0,
      null,
    ]);

  const data = [
    [
      { type: "string", label: "Task ID" },
      { type: "string", label: "Task Name" },
      { type: "string", label: "Priority" },
      { type: "date", label: "Start" },
      { type: "date", label: "End" },
      { type: "number", label: "Duration" },
      { type: "number", label: "Percent Complete" },
      { type: "string", label: "Dependencies" },
    ],
    ...rows,
  ];

  if (rows.length === 0) {
    return <p>No timeline data available.</p>;
  }

  return (
    <Chart
      chartType="Gantt"
      width="100%"
      height="300px"
      data={data}
      loader={<div>Loading timeline...</div>}
    />
  );
}
