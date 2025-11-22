import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal'
import EmployeeForm from '../components/EmployeeForm'
import SkeletonCard from '../components/SkeletonCard'
import ConfirmModal from '../components/ConfirmModal'
import EmployeeDetail from './EmployeeDetail'
import toast from 'react-hot-toast'

function EmployeeCard({ e, onEdit, onDelete, onOpen }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition">
      <div onClick={() => onOpen(e)} className="cursor-pointer">
        <div className="text-lg font-semibold text-indigo-700">
          {e.first_name} {e.last_name}
        </div>
        <div className="text-sm text-slate-500">{e.job_title}</div>
        <div className="text-xs text-slate-400 mt-1">{e.email} • {e.phone}</div>
      </div>
      <div className="flex gap-2 justify-end mt-3">
        <button 
          onClick={() => onEdit(e)} 
          className="px-3 py-1 rounded bg-yellow-400 hover:bg-yellow-500 transition"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(e.id)} 
          className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [openForm, setOpenForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [toDeleteId, setToDeleteId] = useState(null)
  const [detail, setDetail] = useState(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 9

  useEffect(() => { fetchEmployees() }, [page, query])

  async function fetchEmployees() {
    setLoading(true)
    try {
      const params = { q: query, page, pageSize: PAGE_SIZE }
      const res = await api.get('/employees', { params })
      setEmployees(res.data)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  function openCreate() { setEditing(null); setOpenForm(true) }
  function openEdit(e) { setEditing(e); setOpenForm(true) }

  async function handleSave(data) {
    try {
      if (editing) await api.put(`/employees/${editing.id}`, data)
      else await api.post('/employees', data)
      setOpenForm(false)
      fetchEmployees()
      toast.success('Saved')
    } catch {
      toast.error('Save failed')
    }
  }

  function confirmDelete(id) { setToDeleteId(id); setOpenConfirm(true) }
  async function handleDelete() {
    try {
      await api.delete(`/employees/${toDeleteId}`)
      setOpenConfirm(false)
      setEmployees(prev => prev.filter(x => x.id !== toDeleteId))
      toast.success('Deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-indigo-700">Employees</h2>
        <div className="flex gap-2 items-center w-full md:w-auto">
          <input 
            value={query} 
            onChange={e => setQuery(e.target.value)} 
            placeholder="Search employees..." 
            className="border rounded-md p-2 w-full md:w-64 focus:ring focus:ring-indigo-300"
          />
          <button 
            onClick={() => { setPage(1); fetchEmployees() }} 
            className="px-4 py-2 border rounded-md hover:bg-indigo-50 transition"
          >
            Search
          </button>
          <button 
            onClick={openCreate} 
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md shadow transition"
          >
            Add Employee
          </button>
        </div>
      </div>

      {/* Employee Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_,i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {employees.map(e => (
              <EmployeeCard
                key={e.id}
                e={e}
                onEdit={openEdit}
                onDelete={id => confirmDelete(id)}
                onOpen={setDetail}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-slate-600">Page {page}</div>
            <div className="flex gap-2">
              <button 
                onClick={() => setPage(p => Math.max(1, p-1))} 
                className="px-4 py-2 border rounded-md hover:bg-slate-100 transition"
              >
                Prev
              </button>
              <button 
                onClick={() => setPage(p => p+1)} 
                className="px-4 py-2 border rounded-md hover:bg-slate-100 transition"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {/* Modals */}
      <Modal open={openForm} title={editing ? 'Edit Employee' : 'Add Employee'} onClose={() => setOpenForm(false)}>
        <EmployeeForm defaultValues={editing || {}} onCancel={() => setOpenForm(false)} onSubmit={handleSave} />
      </Modal>

      <ConfirmModal 
        open={openConfirm} 
        title="Delete employee" 
        message="Are you sure you want to delete this employee?" 
        onCancel={() => setOpenConfirm(false)} 
        onConfirm={handleDelete} 
      />

      <Modal open={!!detail} title="Employee Detail" onClose={() => setDetail(null)} size="md">
        {detail && <EmployeeDetail employee={detail} onClose={() => setDetail(null)} />}
      </Modal>
    </div>
  )
}