import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function LoginPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await login(username, password)
      nav('/flights')
    } catch (err) {
      setError(err.response?.data || err.message)
    }
  }

  return (
    <div className="app-container" style={{ maxWidth: 680 }}>
      <div className="form-card" style={{ marginTop: 20 }}>
        <h2>Login</h2>
        <form onSubmit={submit} style={{ marginTop:12 }}>
          <div style={{ marginBottom:12 }}>
            <input className="input-box" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
          </div>
          <div style={{ marginBottom:12 }}>
            <input type="password" className="input-box" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          {error && <div style={{ color: 'red', marginBottom:12 }}>{String(error)}</div>}
          <div style={{ display:'flex', justifyContent:'flex-start' }}>
            <button className="btn-main" type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}
