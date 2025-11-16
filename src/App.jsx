import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import CreateTask from './pages/CreateTask'
import EditTask from './pages/EditTask'


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container flex items-center justify-between py-4 bg-purple-900 text-white shadow-md">
          <h1 className="text-xl font-semibold"> Task Manager</h1>
          <nav className="space-x-4">
            <Link to="/" className="text-sm">Home</Link>
            <Link to="/create" className="text-sm text-white">Create Task</Link>
          </nav>
        </div>
      </header>


      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateTask />} />
          <Route path="/edit/:id" element={<EditTask />} />
        </Routes>
      </main>


     
    </div>
  )
}