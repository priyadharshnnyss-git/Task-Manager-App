import React from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { uid } from "../shared/utils";
import TaskForm from "../shared/TaskForm";

export default function CreateTask() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const navigate = useNavigate();

  function onSubmit(values) {
    const newTask = { ...values, id: uid(), completed: false };
    setTasks(prev => [newTask, ...prev]);
    navigate("/");
  }

  return (
    <div className="max-w-2xl mx-auto p-8 mt-10 bg-purple-300 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Task</h2>

      <TaskForm onSubmit={onSubmit} />
    </div>
  );
}
