export default function ManagerDashboard(){
  return (
    <div>
      <div className="page-header"><h2 className="page-title">Manager Dashboard</h2></div>
      <div className="row g-3">
        <div className="col-md-6"><div className="card"><div className="card-body">
          <h5 className="card-title">Team Overview</h5><p className="card-text">Snapshot of team activity.</p>
        </div></div></div>
        <div className="col-md-6"><div className="card"><div className="card-body">
          <h5 className="card-title">Approvals</h5><p className="card-text">Leave and schedule approvals.</p>
        </div></div></div>
      </div>
    </div>
  )
}
