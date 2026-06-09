import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  return (
    <div className="container">

      <div className="todo-card">

        <h1>📚 MCA Study Planner</h1>

        <p>
          Organize assignments, coding practice
          and projects
        </p>

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button
            className="add-btn"
            onClick={addTask}
          >
            Add Task
          </button>

        </div>

        <div className="task-info">
          Total Tasks: {tasks.length}
        </div>

        {tasks.length === 0 ? (
          <div className="empty">
            🚀 No Tasks Added Yet
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task, index) => (
              <li key={task.id}>

                <span>
                  {index + 1}. {task.text}
                </span>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(task.id)
                  }
                >
                  Delete
                </button>

              </li>
            ))}
          </ul>
        )}

        {tasks.length > 0 && (
          <button
            className="clear-btn"
            onClick={clearAllTasks}
          >
            Clear All Tasks
          </button>
        )}

      </div>

    </div>
  );
}

export default App;