// src/components/AddTask.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/taskSlice";
import "./AddTask.css"; // Import the CSS file

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim()) {
      dispatch(
        addTask({
          id: Date.now(),
          description,
          isDone: false,
        })
      );
      setDescription("");
    }
  };

  return (
    <div className="add-task-container">
      <input
        type="text"
        className="add-task-input"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter a new task..."
      />
      <button onClick={handleAdd} className="add-task-button">
        Add Task
      </button>
    </div>
  );
};

export default AddTask;
