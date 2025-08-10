// src/components/ListTask.js
import React, { useState } from "react";
import { useSelector } from "react-redux";
import Task from "./Task";
import "./ListTask.css"; // Import the CSS file

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")} className="filter-button">
          All
        </button>
        <button onClick={() => setFilter("done")} className="filter-button">
          Done
        </button>
        <button onClick={() => setFilter("not")} className="filter-button">
          Not Done
        </button>
      </div>
      <div className="task-list">
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListTask;
