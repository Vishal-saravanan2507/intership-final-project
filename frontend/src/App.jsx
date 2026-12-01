import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Your MongoDB user ID
  const userId = "6b0ee36688df9c8e92943469";

  // Backend API
  const API = "http://localhost:20000/api/v1/task";

  // Fetch assigned tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API}/assigned/${userId}`);

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch tasks");
      }

      setTasks(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete task
  const deleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${taskId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Delete failed");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId),
      );

      alert("Task deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  // Automatically fetch when page loads
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Task Management System</h1>
        <p>View and manage your assigned tasks</p>
      </header>

      <div className="task-heading">
        <h2>My Assigned Tasks</h2>

        <button onClick={fetchTasks}>Refresh Tasks</button>
      </div>

      {loading && <p>Loading tasks...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p className="empty">No tasks assigned yet.</p>
      )}

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <div className="details">
              <span>Priority: {task.priority}</span>

              <span>Status: {task.status}</span>
            </div>

            <button className="delete-btn" onClick={() => deleteTask(task._id)}>
              Delete Task
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
