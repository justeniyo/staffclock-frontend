
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function LoginSecurity() {
  const { login } = useAuth()
  const [email, setEmail] = useState('security@example.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    try { login({ email, password, roleHint: 'security' }) }
    catch (err) { setError(err.message) }
  }

  return (
    <div className="login-page login-security">
      <div className="card login-card">
        <div className="card-header">
          <div className="login-logo">StaffClock</div>
        </div>
        <div className="card-body">
          <div className="login-title">Sign In</div>
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input className="form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            </div>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <button className="btn btn-warning w-100" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}
