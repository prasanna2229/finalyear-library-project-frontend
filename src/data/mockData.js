export const homeRoles = [
  {
    key: 'student',
    title: 'Student',
    description: 'Search books, review issued items, and manage return reminders from your dashboard.',
    icon: 'S',
    path: '/auth/student-login',
    color: '#0f766e',
  },
  {
    key: 'staff',
    title: 'Staff',
    description: 'Handle book issue and return workflows while monitoring daily library circulation.',
    icon: 'T',
    path: '/auth/staff-login',
    color: '#1d4ed8',
  },
  {
    key: 'admin',
    title: 'Admin',
    description: 'Manage books, students, staff, and reports across the library system.',
    icon: 'A',
    path: '/auth/admin-login',
    color: '#c2410c',
  },
]

export const authCards = [
  { title: 'Student Access', body: 'Track issued books, notifications, and return requests in one place.' },
  { title: 'Staff Desk', body: 'Manage search, issue, and return operations with clear circulation tools.' },
  { title: 'Admin Control', body: 'Oversee inventory, students, staff, and reporting from a unified console.' },
]

export const books = [
  { id: 'BK-101', name: 'Clean Code', author: 'Robert C. Martin', status: 'Available', category: 'Programming', quantity: 8 },
  { id: 'BK-102', name: 'The Pragmatic Programmer', author: 'Andrew Hunt', status: 'Issued', category: 'Programming', quantity: 5 },
  { id: 'BK-103', name: 'Atomic Habits', author: 'James Clear', status: 'Available', category: 'Self Help', quantity: 11 },
  { id: 'BK-104', name: 'Deep Work', author: 'Cal Newport', status: 'Reserved', category: 'Productivity', quantity: 3 },
  { id: 'BK-105', name: 'Introduction to Algorithms', author: 'Cormen', status: 'Available', category: 'Academic', quantity: 6 },
]

export const issuedBooks = [
  { id: 'BK-102', name: 'The Pragmatic Programmer', issueDate: '2026-03-10', dueDate: '2026-03-24', status: 'Due Soon' },
  { id: 'BK-087', name: 'Designing Data-Intensive Applications', issueDate: '2026-02-28', dueDate: '2026-03-14', status: 'Overdue' },
]

export const notifications = [
  { id: 'NT-201', book: 'Designing Data-Intensive Applications', message: 'Book is overdue by 8 days. Please initiate return immediately.', status: 'Overdue' },
  { id: 'NT-202', book: 'The Pragmatic Programmer', message: 'Return due in 2 days. Renew or return on time to avoid penalties.', status: 'Reminder' },
]

export const students = [
  { rollNo: '21CS001', name: 'Aarav Patel', department: 'Computer Science', year: '3rd Year' },
  { rollNo: '21EC014', name: 'Diya Sharma', department: 'Electronics', year: '3rd Year' },
  { rollNo: '22ME007', name: 'Rohan Verma', department: 'Mechanical', year: '2nd Year' },
]

export const staffMembers = [
  { staffId: 'ST-01', name: 'Meera Joshi', role: 'Librarian' },
  { staffId: 'ST-02', name: 'Arjun Rao', role: 'Assistant Librarian' },
  { staffId: 'ST-03', name: 'Kiran Nair', role: 'Circulation Executive' },
]

export const reports = [
  { label: 'Books Issued Today', value: '42', helper: 'Daily circulation processed successfully.' },
  { label: 'Overdue Books', value: '19', helper: 'Pending follow-up from staff and students.' },
  { label: 'New Registrations', value: '12', helper: 'Student onboarding completed this week.' },
]

export const staffActivity = [
  { id: 'ACT-01', student: 'Aarav Patel', book: 'The Pragmatic Programmer', action: 'Issue', status: 'Issued' },
  { id: 'ACT-02', student: 'Diya Sharma', book: 'Deep Work', action: 'Return', status: 'Returned' },
  { id: 'ACT-03', student: 'Rohan Verma', book: 'Atomic Habits', action: 'Renew', status: 'Renewed' },
]

export const profileDetails = [
  { label: 'Name', value: 'Aarav Patel' },
  { label: 'Roll Number', value: '21CS001' },
  { label: 'Department', value: 'Computer Science' },
  { label: 'Year', value: '3rd Year' },
]
