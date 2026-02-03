import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

const api = (path, options = {}) => {
  return fetch(path, {
    ...options,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const checkAuth = useCallback(async () => {
    try {
      const res = await api('/api/me')
      if (res.ok) {
        const data = await res.json()
        setUser({ email: data.email, name: data.name })
      } else {
        setUser(null)
      }
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const register = async (name, email, password) => {
    const res = await api('/api/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || 'Registration failed')
    }
    return res.json()
  }

  const login = async (email, password) => {
    const res = await api('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || 'Login failed')
    }
    const data = await res.json()
    setUser({ email: data.email, name: data.name })
    return data
  }

  const logout = async () => {
    await api('/api/logout', { method: 'POST' })
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
