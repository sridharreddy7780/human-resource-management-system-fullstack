import React, { createContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/axios'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      try {
        const payload = jwtDecode(token)
        setUser({ id: payload.userId, email: payload.email, name: payload.name })
      } catch (e) {
        setUser(null)
      }
    }
    setLoading(false)
  }, [])

  // LOGIN (already had)
  async function login(email, password) {
    const res = await api.post('/auth/login', { email, password })
    localStorage.setItem('accessToken', res.data.accessToken)

    const payload = jwtDecode(res.data.accessToken)
    setUser({ id: payload.userId, email: payload.email, name: payload.name })
  }

  // ⭐ NEW: REGISTER ORGANISATION
  async function registerOrg(orgName, name, email, password) {
    // matches backend POST /api/auth/register body
    const res = await api.post('/auth/register', { orgName, name, email, password })
    localStorage.setItem('accessToken', res.data.accessToken)

    // you can either decode or use res.data.user
    const payload = jwtDecode(res.data.accessToken)
    setUser({ id: payload.userId, email: payload.email, name: payload.name })
  }

  // LOGOUT (already had)
  function logout() {
    localStorage.removeItem('accessToken')
    setUser(null)
    try {
      api.post('/auth/logout')
    } catch (e) {
      // ignore
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, registerOrg }}>
      {children}
    </AuthContext.Provider>
  )
}
