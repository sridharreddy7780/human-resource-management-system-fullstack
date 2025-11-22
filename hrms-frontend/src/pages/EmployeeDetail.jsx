import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function EmployeeDetail({ employee }) {
  const [teams, setTeams] = useState([])

  useEffect(() => { fetchTeams() }, [])

  async function fetchTeams() {
    try {
      const res = await api.get('/teams') // backend should include members info
      setTeams(res.data.filter(t => (t.members || []).some(m => m.id === employee.id)))
    } catch (e) { console.error(e) }
  }

  return (
    <div className="space-y-6">
      {/* Employee Info */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="text-xl font-bold text-indigo-700">
          {employee.first_name} {employee.last_name}
        </div>
        <div className="text-sm text-slate-600">{employee.job_title}</div>
        <div className="text-xs text-slate-500 mt-2">
          {employee.email} • {employee.phone}
        </div>
      </div>

      {/* Teams Section */}
      <div>
        <h4 className="text-lg font-semibold text-indigo-700 mb-3">Teams</h4>
        {teams.length ? (
          <ul className="space-y-2">
            {teams.map(t => (
              <li
                key={t.id}
                className="p-3 bg-slate-50 border rounded-md hover:bg-indigo-50 transition"
              >
                <span className="font-medium text-slate-700">{t.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-slate-500 italic">No teams assigned</div>
        )}
      </div>
    </div>
  )
}