import { createContext, useContext, useMemo, useState } from 'react'
import api from '../services/api'
import { clearAuthStorage, getToken, getUser, setAuthStorage } from '../services/storage'

const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [token, setToken] = useState(getToken())
  const [user, setUser] = useState(getUser())

  const login = async (credentials) => {
    const { data } = await api.post('/api/auth/login', credentials)
    setAuthStorage(data.token, data.user)
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const register = async (payload) => {
    const { data } = await api.post('/api/auth/register', payload)
    return data
  }

  const logout = () => {
    clearAuthStorage()
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      login,
      register,
      logout,
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}

export { AuthProvider, useAuth }
