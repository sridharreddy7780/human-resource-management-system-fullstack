import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchLogs() }, [])

  async function fetchLogs() {
    setLoading(true)
    try { 
      const res = await api.get('/logs'); 
      setLogs(res.data) 
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-700">Audit Logs</h2>
        <button 
          onClick={fetchLogs} 
          className="px-4 py-2 border rounded-md hover:bg-indigo-50 transition"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-slate-500">Loading...</div>
      ) : (
        <div className="space-y-4">
          {logs.map(l => (
            <div key={l.id} className="bg-white shadow rounded-lg p-4">
              <div className="text-xs text-slate-500">{new Date(l.created_at).toLocaleString()}</div>
              <div className="text-sm font-medium mt-1 text-indigo-600">
                {l.action} — {l.entity_type ?? 'system'}
              </div>
              <div className="text-xs text-slate-600 mt-2">
                {l.user_id ? `By user ${l.user_id}` : 'System'}
              </div>
              <pre className="mt-2 text-xs text-slate-700 bg-slate-50 p-2 rounded">
                {JSON.stringify(l.details, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}