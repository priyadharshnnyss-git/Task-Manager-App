import React from 'react'


export default function Pagination({ page, setPage, totalPages }) {
    return (
        <div className="flex items-center justify-between">
            <div className="text-sm">Page {page} of {totalPages}</div>
            <div className="flex gap-2">
                <button onClick={() => setPage(1)} disabled={page === 1} className="px-3 py-1 border rounded">First</button>
                <button onClick={() => setPage(prev => Math.max(1, prev - 1))} disabled={page === 1} className="px-3 py-1 border rounded">Prev</button>
                <button onClick={() => setPage(prev => Math.min(totalPages, prev + 1))} disabled={page === totalPages} className="px-3 py-1 border rounded">Next</button>
                <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="px-3 py-1 border rounded">Last</button>
            </div>
        </div>
    )
}