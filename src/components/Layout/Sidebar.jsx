import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Sidebar({ onLogout, variant='staff' }) {
  const { user, leaveRequests } = useAuth()
  const navCls = ({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`

  // Count pending leave requests for managers
  const pendingCount = variant === 'manager' 
    ? leaveRequests.filter(req => req.status === 'pending' && req.manager === user?.email).length
    : 0

  return (
    <div className="d-flex flex-column h-100">
      <div>
        <div className="sidebar-section-title">Navigation</div>

        {variant === 'staff' && (
          <>
            <NavLink to="/clock" className={navCls}>Clock In/Out</NavLink>
            <NavLink to="/staff-dashboard" className={navCls}>Staff Dashboard</NavLink>
            <NavLink to="/staff/request-leave" className={navCls}>Request Leave</NavLink>
          </>
        )}

        {variant === 'manager' && (
          <>
            <NavLink to="/manager-dashboard" className={navCls}>Manager Dashboard</NavLink>
            <NavLink to="/manager/leave-requests" className={navCls}>
              Leave Requests
              {pendingCount > 0 && (
                <span className="badge bg-warning text-dark ms-2">{pendingCount}</span>
              )}
            </NavLink>
          </>
        )}

        {user?.role === 'admin' && variant!=='manager' && (
          <>
            <NavLink to="/admin-dashboard" className={navCls}>Admin Dashboard</NavLink>
            <NavLink to="/admin/register-staff" className={navCls}>Register Staff</NavLink>
            <NavLink to="/admin/manage-staff" className={navCls}>Manage Staff</NavLink>
            <NavLink to="/admin/clock-activities" className={navCls}>Clock Activities</NavLink>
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