import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    const trimmedTask = task.trim();
    if (trimmedTask === "") return;

    const newTasks = [...tasks, trimmedTask].sort((a, b) => a.localeCompare(b));
    setTasks(newTasks);
    setTask("");
  };

  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTask();
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>
      <div>
        <input
          type="text"
          value={task}
          placeholder="Add a new task"
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}{" "}
            <button onClick={() => handleDeleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p>No tasks added yet.</p>}
    </div>
  );
};

export default TodoList;
