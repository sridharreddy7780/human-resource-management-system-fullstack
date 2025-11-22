import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function RegisterOrg() {
  const { registerOrg } = useContext(AuthContext)
  const { register, handleSubmit } = useForm()
  const nav = useNavigate()

  async function onSubmit(data) {
    try {
      await registerOrg(data.orgName, data.name, data.email, data.password)
      toast.success('Organisation created and signed in')
      nav('/')
    } catch {
      toast.error('Failed to create organisation')
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="bg-white shadow-xl rounded-lg w-full max-w-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-indigo-700">Create Organisation</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Organisation Name */}
          <input
            {...register('orgName')}
            placeholder="Organisation name"
            className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
          />

          {/* Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              {...register('name')}
              placeholder="Your name"
              className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
            />
            <input
              {...register('email')}
              placeholder="Email"
              type="email"
              className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
            />
          </div>

          {/* Password */}
          <input
            {...register('password')}
            type="password"
            placeholder="Password"
            className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
          />

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md shadow transition"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}