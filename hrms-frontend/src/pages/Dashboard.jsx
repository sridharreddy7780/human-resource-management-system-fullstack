import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Dashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [employeeCount, setEmployeeCount] = useState(0)
  const [teamCount, setTeamCount] = useState(0)
  const [unassignedCount, setUnassignedCount] = useState(0)
  const [recentLogs, setRecentLogs] = useState([])

  useEffect(() => { fetchData() }, [])

  async function fetchData() {
    try {
      const [empRes, teamRes, logRes] = await Promise.all([
        api.get('/employees'),
        api.get('/teams'),
        api.get('/logs')
      ])

      const employees = empRes.data || []
      const teams = teamRes.data || []
      const logs = logRes.data || []

      setEmployeeCount(employees.length)
      setTeamCount(teams.length)

      // employees that don’t belong to any team
      const assignedIds = new Set()
      teams.forEach(t => (t.members || []).forEach(m => assignedIds.add(m.id)))
      const unassigned = employees.filter(e => !assignedIds.has(e.id))
      setUnassignedCount(unassigned.length)

      // last 5 logs
      setRecentLogs(logs.slice(0, 5))
    } catch (e) {
      console.error('Dashboard fetch error:', e)
    } finally {
      setLoading(false)
    }
  }

  const handleAddEmployee = () => navigate('/employees')
  const handleCreateTeam = () => navigate('/teams')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-indigo-700">Dashboard</h2>
          <p className="text-sm text-slate-600">
            Overview of your organisation’s employees, teams, and recent activity.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleAddEmployee}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md shadow transition"
          >
            Add Employee
          </button>
          <button
            onClick={handleCreateTeam}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow transition"
          >
            Create Team
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <div className="text-sm text-slate-500">Total Employees</div>
          <div className="mt-2 text-4xl font-bold text-indigo-700">
            {loading ? '—' : employeeCount}
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <div className="text-sm text-slate-500">Total Teams</div>
          <div className="mt-2 text-4xl font-bold text-indigo-700">
            {loading ? '—' : teamCount}
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <div className="text-sm text-slate-500">Employees Without Team</div>
          <div className="mt-2 text-4xl font-bold text-indigo-700">
            {loading ? '—' : unassignedCount}
          </div>
        </div>
      </div>

      {/* Recent activity (logs) */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-indigo-700">Recent Activity</h3>
          <button
            onClick={() => navigate('/logs')}
            className="text-sm text-indigo-600 hover:underline"
          >
            View all logs
          </button>
        </div>

        {loading ? (
          <div className="text-sm text-slate-500">Loading activity…</div>
        ) : recentLogs.length === 0 ? (
          <div className="text-sm text-slate-500 italic">No activity yet.</div>
        ) : (
          <ul className="space-y-3 text-sm">
            {recentLogs.map(log => (
              <li
                key={log.id}
                className="flex items-start justify-between border-b last:border-b-0 pb-2"
              >
                <div>
                  <div className="font-medium text-slate-800">{log.action}</div>
                  <div className="text-xs text-slate-500">
                    {log.entity_type ? `${log.entity_type} #${log.entity_id}` : 'System'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">
                    {new Date(log.created_at).toLocaleString()}
                  </div>
                  {log.user_id && (
                    <div className="text-xs text-slate-500">User #{log.user_id}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}