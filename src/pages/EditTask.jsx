import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import TaskForm from "../shared/TaskForm";

export default function EditTask() {
  const { id } = useParams();
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const navigate = useNavigate();

  const task = tasks.find(t => t.id === id);

  function onSubmit(values) {
    const updated = { ...values, id: id };
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
    navigate("/");
  }

  if (!task)
    return <p className="text-center mt-10 text-gray-600">Task not found.</p>;

  return (
    <div className="max-w-2xl mx-auto p-8 mt-10 bg-purple-300 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Task</h2>

      <TaskForm onSubmit={onSubmit} initialValues={task} />
    </div>
  );
}
