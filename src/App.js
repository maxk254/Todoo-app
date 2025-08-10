// src/App.js
import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import './App.css'; // Import the CSS file
function App() {
  return (
    <div className="App">
      <h1>My ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
