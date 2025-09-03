import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Sidebar({ onLogout, variant='staff' }) {
  const { user } = useAuth()
  const navCls = ({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`

  return (
    <div className="d-flex flex-column h-100">
      <div>
        <div className="sidebar-section-title">Navigation</div>

        {variant === 'staff' && (
          <>
            <NavLink to="/clock" className={navCls}>Clock In/Out</NavLink>
            <NavLink to="/staff-dashboard" className={navCls}>Staff Dashboard</NavLink>
          </>
        )}

        {variant === 'manager' && (
          <>
            <NavLink to="/manager-dashboard" className={navCls}>Manager Dashboard</NavLink>
            <NavLink to="/manager-dashboard?tab=approvals" className={navCls}>Approvals</NavLink>
            <NavLink to="/manager-dashboard?tab=team" className={navCls}>Team</NavLink>
          </>
        )}

        {user?.role === 'admin' && variant!=='manager' && (
          <>
            <NavLink to="/admin-dashboard" className={navCls}>Admin Dashboard</NavLink>
            <NavLink to="/admin/manage-staff" className={navCls}>Manage Staff</NavLink>
          </>
        )}

        {user?.role === 'security' && variant!=='manager' && (
          <NavLink to="/security-dashboard" className={navCls}>Security Dashboard</NavLink>
        )}

        {user?.role === 'ceo' && variant!=='manager' && (
          <NavLink to="/ceo-dashboard" className={navCls}>CEO Dashboard</NavLink>
        )}
      </div>

      <div className="sidebar-footer">
        <button className="w-100 sidebar-logout btn mt-2" onClick={onLogout}>Logout</button>
      </div>
    </div>
  )
}
