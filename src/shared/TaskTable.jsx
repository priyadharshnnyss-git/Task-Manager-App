import React from 'react'
import { Link } from 'react-router-dom'


export default function TaskTable({ tasks = [], onDelete, onToggle }) {
    if (!tasks.length) return <div className="p-6 bg-white rounded shadow">No tasks found.</div>


    return (
        <div className="overflow-x-auto bg-white rounded shadow">
            <table className="min-w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="p-3">Title</th>
                        <th className="p-3">Priority</th>
                        <th className="p-3">Due</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(t => (
                        <tr key={t.id} className="border-b hover:bg-gray-50">
                            <td className="p-3">{t.title}<div className="text-xs text-gray-500">{t.description}</div></td>
                            <td className="p-3">{priorityLabel(t.priority)}</td>
                            <td className="p-3">{t.dueDate}</td>
                            <td className="p-3">{t.completed ? 'Done' : 'Pending'}</td>
                            <td className="p-3 space-x-2">
                                <button onClick={() => onToggle(t.id)} className="px-2 py-1 border rounded text-sm">Toggle</button>
                                <Link to={`/edit/${t.id}`} className="px-2 py-1 border rounded text-sm">Edit</Link>
                                <button onClick={() => onDelete(t.id)} className="px-2 py-1 bg-red-50 text-red-600 rounded text-sm">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}


function priorityLabel(v) {
    if (v === 1) return 'Low'
    if (v === 2) return 'Medium'
    return 'High'
}