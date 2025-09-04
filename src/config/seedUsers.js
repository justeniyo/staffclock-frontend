// ===== src/config/seedUsers.js =====
export const seedUsers = {
  // CEO
  "ceo@company.com": { 
    password: "password123", role: "ceo", name: "Sarah Chen", 
    department: "Executive", phone: "+1-555-0101", verified: true 
  },

  // Admin
  "admin@company.com": { 
    password: "password123", role: "admin", name: "Admin User",
    department: "Administration", phone: "+1-555-0100", verified: true 
  },

  // Security
  "security@company.com": { 
    password: "password123", role: "security", name: "Security Officer",
    department: "Security", phone: "+1-555-0102", verified: true 
  },

  // IT Department
  "it.manager@company.com": { 
    password: "password123", role: "staff", name: "Mike Johnson", isManager: true,
    department: "IT", phone: "+1-555-0201", isClockedIn: false, verified: true 
  },
  "dev1@company.com": { 
    password: "password123", role: "staff", name: "Alex Rodriguez",
    department: "IT", manager: "it.manager@company.com", phone: "+1-555-0202", 
    isClockedIn: true, verified: true 
  },
  "dev2@company.com": { 
    password: "password123", role: "staff", name: "Emma Thompson",
    department: "IT", manager: "it.manager@company.com", phone: "+1-555-0203", 
    isClockedIn: false, verified: true 
  },
  "sysadmin@company.com": { 
    password: "password123", role: "staff", name: "David Kim",
    department: "IT", manager: "it.manager@company.com", phone: "+1-555-0204", 
    isClockedIn: true, verified: true 
  },

  // HR Department
  "hr.manager@company.com": { 
    password: "password123", role: "staff", name: "Lisa Wang", isManager: true,
    department: "HR", phone: "+1-555-0301", isClockedIn: false, verified: true 
  },
  "hr.specialist@company.com": { 
    password: "password123", role: "staff", name: "James Wilson",
    department: "HR", manager: "hr.manager@company.com", phone: "+1-555-0302", 
    isClockedIn: false, verified: true 
  },

  // Sales Department
  "sales.manager@company.com": { 
    password: "password123", role: "staff", name: "Robert Davis", isManager: true,
    department: "Sales", phone: "+1-555-0401", isClockedIn: true, verified: true 
  },
  "sales1@company.com": { 
    password: "password123", role: "staff", name: "Jennifer Martinez",
    department: "Sales", manager: "sales.manager@company.com", phone: "+1-555-0402", 
    isClockedIn: true, verified: true 
  },
  "sales2@company.com": { 
    password: "password123", role: "staff", name: "Christopher Lee",
    department: "Sales", manager: "sales.manager@company.com", phone: "+1-555-0403", 
    isClockedIn: false, verified: true 
  },

  // Operations Department  
  "ops.manager@company.com": { 
    password: "password123", role: "staff", name: "Maria Garcia", isManager: true,
    department: "Operations", phone: "+1-555-0501", isClockedIn: false, verified: true 
  },
  "ops1@company.com": { 
    password: "password123", role: "staff", name: "Thomas Anderson",
    department: "Operations", manager: "ops.manager@company.com", phone: "+1-555-0502", 
    isClockedIn: true, verified: true 
  }
}

// Sample leave requests
export const seedLeaveRequests = [
  {
    id: "lr_001",
    staffId: "dev1@company.com", 
    staffName: "Alex Rodriguez",
    department: "IT",
    manager: "it.manager@company.com",
    type: "Annual",
    startDate: "2025-09-15",
    endDate: "2025-09-17", 
    reason: "Family vacation to celebrate anniversary",
    status: "pending",
    requestDate: "2025-09-01T10:30:00Z",
    processedBy: null,
    processedDate: null,
    notes: ""
  },
  {
    id: "lr_002",
    staffId: "dev2@company.com", 
    staffName: "Emma Thompson",
    department: "IT",
    manager: "it.manager@company.com",
    type: "Sick",
    startDate: "2025-08-28",
    endDate: "2025-08-30", 
    reason: "Medical appointment and recovery",
    status: "approved",
    requestDate: "2025-08-27T08:15:00Z",
    processedBy: "it.manager@company.com",
    processedDate: "2025-08-27T14:20:00Z",
    notes: "Hope you feel better soon. Take care of yourself."
  },
  {
    id: "lr_003",
    staffId: "sales1@company.com", 
    staffName: "Jennifer Martinez",
    department: "Sales",
    manager: "sales.manager@company.com",
    type: "Personal",
    startDate: "2025-09-20",
    endDate: "2025-09-20", 
    reason: "Child's school event",
    status: "rejected",
    requestDate: "2025-09-02T16:45:00Z",
    processedBy: "sales.manager@company.com",
    processedDate: "2025-09-02T18:30:00Z",
    notes: "Important client meeting scheduled. Can we reschedule?"
  },
  {
    id: "lr_004",
    staffId: "hr.specialist@company.com", 
    staffName: "James Wilson",
    department: "HR",
    manager: "hr.manager@company.com",
    type: "Emergency",
    startDate: "2025-09-05",
    endDate: "2025-09-06", 
    reason: "Family emergency - immediate attention required",
    status: "approved",
    requestDate: "2025-09-04T22:10:00Z",
    processedBy: "hr.manager@company.com",
    processedDate: "2025-09-05T07:00:00Z",
    notes: "Approved immediately. Please keep us updated."
  }
]

// Sample clock activities
export const seedClockActivities = [
  {
    id: "ca_001",
    staffId: "dev1@company.com",
    staffName: "Alex Rodriguez", 
    department: "IT",
    action: "clock_in",
    timestamp: "2025-09-03T09:15:23Z",
    location: "Office",
    notes: ""
  },
  {
    id: "ca_002", 
    staffId: "dev1@company.com",
    staffName: "Alex Rodriguez", 
    department: "IT", 
    action: "clock_out",
    timestamp: "2025-09-02T17:30:45Z",
    location: "Office",
    notes: "Completed project milestone"
  },
  {
    id: "ca_003",
    staffId: "sales1@company.com",
    staffName: "Jennifer Martinez", 
    department: "Sales",
    action: "clock_in", 
    timestamp: "2025-09-03T08:45:12Z",
    location: "Remote",
    notes: "Working from home today"
  },
  {
    id: "ca_004",
    staffId: "ops1@company.com", 
    staffName: "Thomas Anderson",
    department: "Operations",
    action: "clock_in",
    timestamp: "2025-09-03T07:00:00Z", 
    location: "Field",
    notes: "Site inspection at warehouse"
  },
  {
    id: "ca_005",
    staffId: "sysadmin@company.com",
    staffName: "David Kim", 
    department: "IT",
    action: "clock_in",
    timestamp: "2025-09-03T09:30:15Z",
    location: "Office", 
    notes: "Server maintenance scheduled"
  }
]
