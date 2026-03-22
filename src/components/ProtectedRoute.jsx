import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ allowedRoles }) {
  const { token, user } = useAuth()

  if (!token || !user) {
    return <Navigate to="/auth/student-login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/svn-library" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
