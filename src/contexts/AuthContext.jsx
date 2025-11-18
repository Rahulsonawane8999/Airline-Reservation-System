import React, { createContext, useState, useEffect, useContext } from 'react'
//import jwtDecode from 'jwt-decode'
import { jwtDecode } from 'jwt-decode';

import api from '../services/api/axios'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const tokenKey = 'auth.token'
  const userKey = 'auth.user'

  const [token, setToken] = useState(() => localStorage.getItem(tokenKey) || null)
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(userKey)
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem(tokenKey, token)
      api.setAuthToken(token)
      try {
        const decoded = jwtDecode(token)
        // minimal user data from decoded or stored user
        if (!user) {
          setUser({ username: decoded.sub })
        }
      } catch (e) {
        // ignore
      }
    } else {
      localStorage.removeItem(tokenKey)
      api.setAuthToken(null)
    }
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem(userKey, JSON.stringify(user))
    else localStorage.removeItem(userKey)
  }, [user])

  const login = async (username, password) => {
    const resp = await api.post('/auth/login', { username, password })
    const data = resp.data
    if (!data.token) throw new Error('No token returned')
    setToken(data.token)
    setUser({ id: data.id, username: data.username, email: data.email })
    return data
  }

  const signup = async (username, password, email) => {
    await api.post('/auth/signup', { username, password, email })
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const isAuthenticated = !!token
  const userHasRole = (role) => {
    // token doesn't include roles in backend response, so we store roles only if backend returns them.
    // For now, check user object roles array if present
    if (!user || !user.roles) return false
    return user.roles.includes(role)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, signup, logout, isAuthenticated, userHasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => useContext(AuthContext)