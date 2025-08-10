// src/components/Task.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask, toggleDone } from "../store/taskSlice";
import "./Task.css"; // Import the CSS file

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleEdit = () => {
    if (newDescription.trim()) {
      dispatch(editTask({ id: task.id, description: newDescription }));
      setIsEditing(false);
    }
  };

  const taskItemClass = `task-item ${task.isDone ? "done" : ""}`;

  return (
    <div className={taskItemClass}>
      {isEditing ? (
        <input
          type="text"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="task-description"
        />
      ) : (
        <span className="task-description">{task.description}</span>
      )}
      <div className="task-item-buttons">
        <button
          onClick={() => dispatch(toggleDone(task.id))}
          className="done-button"
        >
          {task.isDone ? "Undo" : "Done"}
        </button>
        {isEditing ? (
          <button onClick={handleEdit} className="edit-button">
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="edit-button">
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;
