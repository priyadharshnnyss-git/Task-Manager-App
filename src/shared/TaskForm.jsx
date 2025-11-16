import React from 'react'
import useForm from '../hooks/useForm'


const priorities = [{ label: 'Low', value: 1 }, { label: 'Medium', value: 2 }, { label: 'High', value: 3 }]


export default function TaskForm({ initialValues = { title: '', description: '', priority: 2, dueDate: '' }, onSubmit }) {
    const form = useForm(initialValues, onSubmit)


    return (
        <form onSubmit={form.submit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium">Title</label>
                <input name="title" value={form.values.title} onChange={form.handleChange} className="w-full border p-2 rounded" />
                {form.errors.title && <p className="text-xs text-red-500">{form.errors.title}</p>}
            </div>


            <div>
                <label className="block text-sm font-medium">Description</label>
                <textarea name="description" value={form.values.description} onChange={form.handleChange} className="w-full border p-2 rounded h-24" />
            </div>


            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium">Priority</label>
                    <select name="priority" value={form.values.priority} onChange={form.handleChange} className="w-full border p-2 rounded">
                        {priorities.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                    </select>
                </div>


                <div>
                    <label className="block text-sm font-medium">Due Date</label>
                    <input name="dueDate" type="date" value={form.values.dueDate} onChange={form.handleChange} className="w-full border p-2 rounded" />
                    {form.errors.dueDate && <p className="text-xs text-red-500">{form.errors.dueDate}</p>}
                </div>
            </div>


            <div className="flex gap-2">
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
                <button type="button" onClick={() => window.history.back()} className="px-4 py-2 border rounded">Cancel</button>
            </div>
        </form>
    )
}