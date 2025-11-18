import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function SignupPage(){
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { signup } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await signup(username, password, email)
      nav('/login')
    } catch (err) {
      setError(err.response?.data || err.message)
    }
  }

  return (
    <div className="signup-page-centered">
      <div className="signup-card-modern">
        <h2 className="signup-card-title">Create your account</h2>
        <div className="signup-card-sub">Sign up for instant bookings and more offers.</div>
        <form onSubmit={submit} className="signup-form-modern">
          <input className="input signup-input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
          <input className="input signup-input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} type="email" />
          <input className="input signup-input" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" />
          {error && <div className="error-text" style={{ marginBottom: 14 }}>{String(error)}</div>}
          <button className="btn btn-main signup-btn" type="submit">Create account</button>
        </form>
      </div>
    </div>
  )
}