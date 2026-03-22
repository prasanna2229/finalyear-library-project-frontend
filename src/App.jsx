import { CssBaseline, ThemeProvider } from '@mui/material'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import theme from './theme'
import HomePage from './pages/HomePage'
import AuthLayout from './layout/AuthLayout'
import DashboardLayout from './layout/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import StudentLogin from './pages/auth/StudentLogin'
import StaffLogin from './pages/auth/StaffLogin'
import AdminLogin from './pages/auth/AdminLogin'
import Signup from './pages/auth/Signup'
import StudentDashboard from './pages/student/StudentDashboard'
import StudentBookSearch from './pages/student/StudentBookSearch'
import StudentIssuedBooks from './pages/student/StudentIssuedBooks'
import StudentNotifications from './pages/student/StudentNotifications'
import StudentProfile from './pages/student/StudentProfile'
import StaffDashboard from './pages/staff/StaffDashboard'
import StaffBookSearch from './pages/staff/StaffBookSearch'
import StaffIssueBook from './pages/staff/StaffIssueBook'
import StaffReturnBook from './pages/staff/StaffReturnBook'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminBooks from './pages/admin/AdminBooks'
import AdminManageStudents from './pages/admin/AdminManageStudents'
import AdminStaff from './pages/admin/AdminStaff'
import AdminReports from './pages/admin/AdminReports'

const studentNavItems = [
  { label: 'Dashboard', path: '/student/dashboard', caption: 'Overview of reading activity' },
  { label: 'Search Books', path: '/student/books', caption: 'Search available catalog' },
  { label: 'Issued Books', path: '/student/issued', caption: 'Books currently borrowed' },
  { label: 'Notifications', path: '/student/notifications', caption: 'Due and overdue alerts' },
  { label: 'Profile', path: '/student/profile', caption: 'Student account details' },
  { label: 'Logout', path: '/auth/student-login', caption: 'Back to login', isLogout: true },
]

const staffNavItems = [
  { label: 'Dashboard', path: '/staff/dashboard', caption: 'Desk overview and updates' },
  { label: 'Book Search', path: '/staff/books', caption: 'Search books quickly' },
  { label: 'Issue Book', path: '/staff/issue', caption: 'Create issue requests' },
  { label: 'Return Book', path: '/staff/return', caption: 'Process returns' },
  { label: 'Logout', path: '/auth/staff-login', caption: 'Back to login', isLogout: true },
]

const adminNavItems = [
  { label: 'Dashboard', path: '/admin/dashboard', caption: 'System overview and stats' },
  { label: 'Books', path: '/admin/books', caption: 'Add and manage inventory' },
  { label: 'Students', path: '/admin/students', caption: 'Student records and updates' },
  { label: 'Staff', path: '/admin/staff', caption: 'Library staff directory' },
  { label: 'Reports', path: '/admin/reports', caption: 'Operational summary view' },
  { label: 'Logout', path: '/auth/admin-login', caption: 'Back to login', isLogout: true },
]

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/svn-library" replace />} />
          <Route path="/svn-library" element={<HomePage />} />

          <Route path="/auth" element={<AuthLayout />}>
            <Route path="student-login" element={<StudentLogin />} />
            <Route path="staff-login" element={<StaffLogin />} />
            <Route path="admin-login" element={<AdminLogin />} />
            <Route path="signup" element={<Signup />} />
            <Route index element={<Navigate to="student-login" replace />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route
              path="/student"
              element={
                <DashboardLayout
                  title="Student Portal"
                  subtitle="Browse, track, and return your library books"
                  accent="Student"
                  navItems={studentNavItems}
                />
              }
            >
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="books" element={<StudentBookSearch />} />
              <Route path="issued" element={<StudentIssuedBooks />} />
              <Route path="notifications" element={<StudentNotifications />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
            <Route
              path="/staff"
              element={
                <DashboardLayout
                  title="Staff Portal"
                  subtitle="Manage circulation and library desk actions"
                  accent="Staff"
                  navItems={staffNavItems}
                />
              }
            >
              <Route path="dashboard" element={<StaffDashboard />} />
              <Route path="books" element={<StaffBookSearch />} />
              <Route path="issue" element={<StaffIssueBook />} />
              <Route path="return" element={<StaffReturnBook />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route
              path="/admin"
              element={
                <DashboardLayout
                  title="Admin Portal"
                  subtitle="Control inventory, users, and reports"
                  accent="Admin"
                  navItems={adminNavItems}
                />
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="books" element={<AdminBooks />} />
              <Route path="students" element={<AdminManageStudents />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="reports" element={<AdminReports />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/svn-library" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
