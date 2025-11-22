import React from 'react'
import { FiX } from 'react-icons/fi' // optional close icon

export default function Modal({ open, title, onClose, children, size = 'md' }) {
  if (!open) return null

  const sizes = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' }

  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-auto">
      <div
        className={`bg-white rounded-lg shadow-xl w-full ${sizes[size]} overflow-hidden animate-fadeIn`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b bg-slate-50">
          <h3 className="font-semibold text-indigo-700">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-red-600 transition"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}