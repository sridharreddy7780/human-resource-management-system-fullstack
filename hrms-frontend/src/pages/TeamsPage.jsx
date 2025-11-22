import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal'
import TeamForm from '../components/TeamForm'
import SkeletonCard from '../components/SkeletonCard'
import ConfirmModal from '../components/ConfirmModal'
import toast from 'react-hot-toast'

function TeamCard({ t, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-lg font-semibold text-indigo-700">{t.name}</div>
          <div className="text-sm text-slate-600">{t.description}</div>
          <div className="text-xs text-slate-500 mt-2">
            Members: {t.members?.length ?? t.members_count ?? 0}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onEdit(t)}
            className="px-3 py-1 rounded-md bg-yellow-400 hover:bg-yellow-500 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(t.id)}
            className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TeamsPage() {
  const [teams, setTeams] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [toDelete, setToDelete] = useState(null)

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    setLoading(true)
    try {
      const [tRes, eRes] = await Promise.all([api.get('/teams'), api.get('/employees')])
      setTeams(tRes.data)
      setEmployees(eRes.data)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  function openCreate() { setEditing(null); setOpen(true) }
  function openEdit(t) { setEditing({ ...t, employeeIds: (t.members || []).map(m => m.id) }); setOpen(true) }

  async function handleSave(payload) {
    try {
      if (editing) await api.put(`/teams/${editing.id}`, payload)
      else await api.post('/teams', payload)
      setOpen(false)
      fetchAll()
      toast.success('Saved')
    } catch {
      toast.error('Save failed')
    }
  }

  function confirmDelete(id) { setToDelete(id); setOpenConfirm(true) }
  async function handleDelete() {
    try {
      await api.delete(`/teams/${toDelete}`)
      setOpenConfirm(false)
      setTeams(prev => prev.filter(t => t.id !== toDelete))
      toast.success('Deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-indigo-700">Teams</h2>
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md shadow transition"
        >
          Create Team
        </button>
      </div>

      {/* Team Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map(t => (
            <TeamCard key={t.id} t={t} onEdit={openEdit} onDelete={confirmDelete} />
          ))}
        </div>
      )}

      {/* Modals */}
      <Modal open={open} title={editing ? 'Edit Team' : 'Create Team'} onClose={() => setOpen(false)}>
        <TeamForm
          defaultValues={editing || {}}
          employeesOptions={employees.map(e => ({ id: e.id, label: `${e.first_name} ${e.last_name}` }))}
          onCancel={() => setOpen(false)}
          onSubmit={handleSave}
        />
      </Modal>

      <ConfirmModal
        open={openConfirm}
        title="Delete Team"
        message="Are you sure you want to delete this team?"
        onCancel={() => setOpenConfirm(false)}
        onConfirm={handleDelete}
      />
    </div>
  )
}