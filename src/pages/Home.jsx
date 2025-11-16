import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  // Toggle completed (line-through)
  const toggleComplete = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // Delete task
  const deleteTask = (id) => {
    const filtered = tasks.filter((t) => t.id !== id);
    setTasks(filtered);
    localStorage.setItem("tasks", JSON.stringify(filtered));
  };

  // Apply filters
  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      statusFilter === "All" || task.status === statusFilter;

    const priorityMatch =
      priorityFilter === "All" || task.priority === priorityFilter;

    return statusMatch && priorityMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 🌟 Sticky Navbar */}
      <nav className="w-full bg-purple-400 text-white py-5 px-8 rounded-lg shadow-lg sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between ">
          <h1 className="text-2xl font-bold tracking-wide">
            Task Management App
          </h1>

          <div className="flex items-center gap-6 text-lg font-medium">
            <Link
              to="/"
              className="hover:text-indigo-200 transition"
            >
              Home
            </Link>

            <Link
              to="/create"
              className="bg-white text-purple-950 px-4 py-2 rounded-lg shadow-md hover:bg-indigo-100 transition"
            >
              + Create Task
            </Link>
          </div>
        </div>
      </nav>

      {/* Filters */}
      <div className="max-w-5xl mx-auto mt-8 bg-purple-400 p-5 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Filters</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block font-medium mb-1">Filter by Status</label>
            <select
              className="w-full border p-2 rounded-lg"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Filter by Priority</label>
            <select
              className="w-full border p-2 rounded-lg"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

        </div>
      </div>

      {/* Task List */}
      <div className="max-w-5xl mx-auto mt-8">
        <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>

        {filteredTasks.length === 0 ? (
          <p className="text-gray-500 text-lg">No tasks found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
              >
                {/* Task Title */}
                <h3
                  onClick={() => toggleComplete(task.id)}
                  className={`text-xl font-semibold cursor-pointer ${
                    task.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {task.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-gray-700">{task.description}</p>

                {/* Status + Priority */}
                <div className="flex items-center gap-6 mt-3">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm">
                    {task.status}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-lg text-sm ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-4">
                  <Link
                    to={`/edit/${task.id}`}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
