import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const { login } = useContext(AuthContext)
  const { register, handleSubmit } = useForm()
  const nav = useNavigate()

  async function onSubmit(data) {
    try {
      await login(data.email, data.password)
      toast.success('Signed in')
      nav('/')
    } catch {
      toast.error('Login failed — check credentials')
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="bg-white shadow-xl rounded-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-indigo-700">Sign in</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <input
            {...register('email')}
            placeholder="Email"
            type="email"
            className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
          />

          {/* Password */}
          <input
            {...register('password')}
            type="password"
            placeholder="Password"
            className="w-full border rounded-md p-3 focus:ring focus:ring-indigo-300"
          />

          {/* Actions */}
          <div className="flex justify-between items-center">
            <Link
              to="/register"
              className="text-sm text-slate-500 hover:text-indigo-600 transition"
            >
              Create Organisation
            </Link>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md shadow transition"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}