import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  first_name: yup.string().required('First name is required'),
  last_name: yup.string(),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string(),
  job_title: yup.string()
}).required()

export default function EmployeeForm({ defaultValues = {}, onSubmit, onCancel }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  })

  useEffect(() => reset(defaultValues), [defaultValues, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* First + Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <input
            {...register('first_name')}
            placeholder="First name"
            className={`w-full border rounded-md p-3 focus:ring focus:ring-indigo-300 ${
              errors.first_name ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.first_name && (
            <p className="text-xs text-red-600 mt-1">{errors.first_name.message}</p>
          )}
        </div>
        <div>
          <input
            {...register('last_name')}
            placeholder="Last name"
            className="w-full border border-slate-300 rounded-md p-3 focus:ring focus:ring-indigo-300"
          />
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <input
            {...register('email')}
            placeholder="Email"
            type="email"
            className={`w-full border rounded-md p-3 focus:ring focus:ring-indigo-300 ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <input
            {...register('phone')}
            placeholder="Phone"
            className="w-full border border-slate-300 rounded-md p-3 focus:ring focus:ring-indigo-300"
          />
        </div>
      </div>

      {/* Job Title */}
      <input
        {...register('job_title')}
        placeholder="Job title"
        className="w-full border border-slate-300 rounded-md p-3 focus:ring focus:ring-indigo-300"
      />

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-md border border-slate-300 hover:bg-slate-100 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white shadow transition"
        >
          Save
        </button>
      </div>
    </form>
  )
}