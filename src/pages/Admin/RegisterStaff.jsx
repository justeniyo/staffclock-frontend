import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function RegisterStaff() {
  const { registerStaff, verifyOTP, allUsers } = useAuth()
  const [step, setStep] = useState(1) // 1: Form, 2: OTP Verification
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    role: 'staff',
    isManager: false,
    manager: ''
  })
  const [otp, setOtp] = useState('')
  const [generatedOTP, setGeneratedOTP] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const departments = ['IT', 'HR', 'Sales', 'Operations', 'Finance', 'Marketing']
  const managers = Object.entries(allUsers).filter(([email, user]) => 
    user.isManager && user.role === 'staff'
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    try {
      if (allUsers[formData.email]) {
        throw new Error('Email already exists')
      }
      
      const result = registerStaff(formData)
      setGeneratedOTP(result.otp) // In production, don't store this
      setStep(2)
      setSuccess(`Registration initiated! OTP sent to ${formData.email}`)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleVerifyOTP = (e) => {
    e.preventDefault()
    setError('')
    
    try {
      verifyOTP(formData.email, otp)
      setSuccess('Staff member registered and verified successfully!')
      setStep(1)
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        role: 'staff',
        isManager: false,
        manager: ''
      })
      setOtp('')
      setGeneratedOTP('')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Register New Staff</h2>
      </div>
      
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  {step === 1 ? 'Staff Information' : 'Email Verification'}
                </h5>
                <div className="progress" style={{ width: '200px' }}>
                  <div 
                    className="progress-bar bg-warning" 
                    style={{ width: `${(step / 2) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="card-body">
              {step === 1 ? (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name *</label>
                      <input 
                        type="text" 
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" 
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number *</label>
                      <input 
                        type="tel" 
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1-555-0123"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Department *</label>
                      <select 
                        className="form-select"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Department</option>
                        {departments.map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Role *</label>
                      <select 
                        className="form-select"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                      >
                        <option value="staff">Staff</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <div className="form-check mt-4">
                        <input 
                          type="checkbox" 
                          className="form-check-input"
                          name="isManager"
                          checked={formData.isManager}
                          onChange={handleChange}
                        />
                        <label className="form-check-label">Is Manager</label>
                      </div>
                    </div>
                    {!formData.isManager && formData.role === 'staff' && (
                      <div className="col-12">
                        <label className="form-label">Reports To</label>
                        <select 
                          className="form-select"
                          name="manager"
                          value={formData.manager}
                          onChange={handleChange}
                        >
                          <option value="">Select Manager (Optional)</option>
                          {managers.map(([email, manager]) => (
                            <option key={email} value={email}>
                              {manager.name} - {manager.department}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                  
                  {error && <div className="alert alert-danger mt-3">{error}</div>}
                  {success && <div className="alert alert-success mt-3">{success}</div>}
                  
                  <div className="mt-4">
                    <button type="submit" className="btn btn-warning">
                      Send Verification Email
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP}>
                  <div className="text-center mb-4">
                    <h6>Verification code sent to:</h6>
                    <strong>{formData.email}</strong>
                    <div className="mt-2 small text-muted">
                      For demo purposes, the OTP is: <code>{generatedOTP}</code>
                    </div>
                  </div>
                  
                  <div className="row justify-content-center">
                    <div className="col-md-6">
                      <label className="form-label">Enter 6-digit OTP *</label>
                      <input 
                        type="text" 
                        className="form-control text-center"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="123456"
                        maxLength="6"
                        required
                      />
                    </div>
                  </div>
                  
                  {error && <div className="alert alert-danger mt-3">{error}</div>}
                  {success && <div className="alert alert-success mt-3">{success}</div>}
                  
                  <div className="mt-4 d-flex gap-2 justify-content-center">
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </button>
                    <button type="submit" className="btn btn-warning">
                      Verify & Register
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
