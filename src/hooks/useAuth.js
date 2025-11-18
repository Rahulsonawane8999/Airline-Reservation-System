import { useContext } from 'react'
import { AuthProvider, useAuthContext } from '../contexts/AuthContext'

export function useAuth() {
  return useAuthContext()
}


