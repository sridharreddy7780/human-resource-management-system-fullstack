import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import Select from 'react-select'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  name: yup.string().required('Team name required'),
  description: yup.string(),
  employeeIds: yup.array()
}).required()

export default function TeamForm({ defaultValues = {}, employeesOptions = [], onSubmit, onCancel }) {
  const { control, register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { ...defaultValues, employeeIds: defaultValues.employeeIds || [] }
  })
  const options = employeesOptions.map(e => ({ value: e.id, label: e.label }))

  useEffect(() => {
    const values = { ...defaultValues, employeeIds: (defaultValues.employeeIds || []).map(id => Number(id)) }
    reset(values)
  }, [defaultValues, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div>
        <input {...register('name')} placeholder="Team name" className="w-full border rounded p-2" />
        <div className="text-xs text-red-600">{errors.name?.message}</div>
      </div>

      <div>
        <textarea {...register('description')} placeholder="Description" className="w-full border rounded p-2 h-24" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Assign employees</label>
        <Controller
          name="employeeIds"
          control={control}
          render={({ field }) => (
            <Select
              isMulti
              options={options}
              value={options.filter(o => field.value?.includes(o.value))}
              onChange={(val) => field.onChange(val ? val.map(v => v.value) : [])}
              placeholder="Select employees..."
            />
          )}
        />
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-3 py-1 rounded-md border">Cancel</button>
        <button type="submit" className="px-3 py-1 rounded-md bg-indigo-600 text-white">Save</button>
      </div>
    </form>
  )
}
