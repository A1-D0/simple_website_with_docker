import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const auth = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Use the context method so it updates global auth state
      await auth.login(email, password)
      navigate(state?.from?.pathname ?? '/')
    } catch (err) {
      setError(err?.message || 'Sign-in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h2>Sign in</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 10 }}>
        <label>
          Email
          <input
            className="input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            className="input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <Link to="/signup" className="btn ghost">Create account</Link>
        </div>
      </form>
    </div>
  )
}

