import { useState } from 'react'

export default function ManageStaff(){
  const [staff, setStaff] = useState([
    { id: 1, name: 'Staff User', email: 'staff@example.com', role: 'staff' },
    { id: 2, name: 'Manager User', email: 'manager@example.com', role: 'staff', isManager: true }
  ])

  const update = (idx, updates) => {
    const copy = [...staff]
    copy[idx] = { ...copy[idx], ...updates }
    setStaff(copy)
  }

  return (
    <div>
      <div className="page-header"><h2 className="page-title">Manage Staff</h2></div>
      <div className="card p-3">
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Manager</th></tr></thead>
            <tbody>
              {staff.map((s,i)=>(
                <tr key={s.id}>
                  <td><input className="form-control form-control-sm" defaultValue={s.name} onBlur={e=>update(i,{name:e.target.value})}/></td>
                  <td><input className="form-control form-control-sm" defaultValue={s.email} onBlur={e=>update(i,{email:e.target.value})}/></td>
                  <td>
                    <select className="form-select form-select-sm" defaultValue={s.role} onChange={e=>update(i,{role:e.target.value})}>
                      <option value="staff">Staff</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="text-center">
                    <input type="checkbox" className="form-check-input" defaultChecked={!!s.isManager} onChange={e=>update(i,{isManager:e.target.checked})}/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
