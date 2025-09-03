import { Link } from 'react-router-dom'
export default function AdminDashboard(){
  return (
    <div>
      <div className="page-header"><h2 className="page-title">Admin Dashboard</h2></div>
      <div className="row g-3">
        <div className="col-md-6"><div className="card"><div className="card-body">
          <h5 className="card-title">Manage Staff</h5>
          <p className="card-text">Update details, set roles, deactivate accounts.</p>
          <Link to="/admin/manage-staff" className="btn btn-outline-dark">Open</Link>
        </div></div></div>
      </div>
    </div>
  )
}
