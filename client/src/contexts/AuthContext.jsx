import React from 'react'
import { api } from '../api' // real API client

// 1️⃣ Create the context
const AuthContext = React.createContext(null)

// 2️⃣ Hook so components can consume the context
export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return ctx
}

// Internal reducer for consistent state handling
function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.user, token: action.token ?? null }
    case 'LOGOUT':
      return { user: null, token: null }
    default:
      return state
  }
}

// Provider that wraps your app
export function AuthProvider({ children }) {
  const [state, dispatch] = React.useReducer(reducer, { user: null, token: null })

  // On app load, check if a cookie-based session exists
  React.useEffect(() => {
    (async () => {
      try {
        const { user } = await api.me()
        if (user) dispatch({ type: 'LOGIN', user, token: null })
      } catch {
        // silently ignore; not logged in
      }
    })()
  }, [])

  // Log in (sets httpOnly cookie via backend)
  const login = async (email, password) => {
    const { user } = await api.login({ email, password })
    dispatch({ type: 'LOGIN', user, token: null })
  }

  // Log out
  const logout = async () => {
    try {
      await api.logout()
    } catch {
      /* ignore */
    }
    dispatch({ type: 'LOGOUT' })
  }

  // Memoized value passed to consumers
  const value = React.useMemo(() => ({ ...state, login, logout }), [state])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

