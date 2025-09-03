export default function StaffDashboard(){
  return (
    <div>
      <div className="page-header"><h2 className="page-title">Staff Dashboard</h2></div>
      <div className="row g-3">
        <div className="col-md-4"><div className="card"><div className="card-body">
          <h5 className="card-title">My Shifts</h5><p className="card-text">Upcoming and recent shifts.</p>
        </div></div></div>
        <div className="col-md-4"><div className="card"><div className="card-body">
          <h5 className="card-title">Attendance</h5><p className="card-text">Clock-in history.</p>
        </div></div></div>
        <div className="col-md-4"><div className="card"><div className="card-body">
          <h5 className="card-title">Requests</h5><p className="card-text">Leave & schedule requests.</p>
        </div></div></div>
      </div>
    </div>
  )
}
