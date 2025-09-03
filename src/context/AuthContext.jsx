import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { seedUsers } from '../config/seedUsers'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [user, setUser] = useState(()=>{
    const saved = localStorage.getItem('sc_user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(()=>{
    if (user) localStorage.setItem('sc_user', JSON.stringify(user))
    else localStorage.removeItem('sc_user')
  }, [user])

  const login = ({ email, password, roleHint }) => {
    const record = seedUsers[email]
    if (!record || record.password !== password) throw new Error('Invalid credentials')
    if (roleHint && record.role !== roleHint) throw new Error('Wrong portal for this user')
    const u = { ...record, email }
    setUser(u)
    if (u.role === 'staff') navigate('/clock', { replace: true })
    if (u.role === 'admin') navigate('/admin-dashboard', { replace: true })
    if (u.role === 'security') navigate('/security-dashboard', { replace: true })
    if (u.role === 'ceo') navigate('/ceo-dashboard', { replace: true })
  }

  const logout = () => { setUser(null); navigate('/', { replace: true }) }
  const clockIn = () => setUser(prev => ({ ...prev, isClockedIn: true }))
  const clockOut = () => setUser(prev => ({ ...prev, isClockedIn: false }))

  const isOnManager = location.pathname.startsWith('/manager')

  const value = useMemo(()=>({ user, login, logout, clockIn, clockOut, isOnManager }),[user, isOnManager])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
