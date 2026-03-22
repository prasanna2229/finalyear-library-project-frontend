import { useState } from 'react'
import {
  Alert,
  Button,
  MenuItem,
  Snackbar,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import AuthFormCard from '../../components/AuthFormCard'
import { useAuth } from '../../context/AuthContext'

function Signup() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  })
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
  })
  const [apiError, setApiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
    setErrors((current) => ({
      ...current,
      [name]: '',
    }))
    setApiError('')
  }

  const validateForm = () => {
    const nextErrors = {
      name: '',
      email: '',
      password: '',
      role: '',
    }

    if (!formData.name.trim()) nextErrors.name = 'Name is required'
    if (!formData.email.trim()) nextErrors.email = 'Email is required'
    if (!formData.password.trim()) nextErrors.password = 'Password is required'
    if (!formData.role.trim()) nextErrors.role = 'Role is required'

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateForm()

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors)
      return
    }

    try {
      setIsLoading(true)
      const response = await register(formData)
      setSnackbar({
        open: true,
        message: response.message || 'Your request is sent to admin for approval',
        severity: 'success',
      })
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'student',
      })
      setTimeout(() => navigate('/auth/student-login'), 1500)
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed. Please try again.'
      setApiError(message)
      setSnackbar({
        open: true,
        message,
        severity: 'error',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <AuthFormCard
        title="Create Account"
        overline="Request Access"
        description="Register as a student or staff member. Your account will require admin approval before login."
        infoTitle="Request your library access."
        infoDescription="Submit your details to the library admin team and wait for approval before signing in."
        highlights={[
          { title: 'Student Access', description: 'Search books, track issues, and manage library reminders.' },
          { title: 'Staff Access', description: 'Handle issue and return workflows after account approval.' },
        ]}
        fields={[
          { name: 'name', label: 'Name', placeholder: 'Enter your full name' },
          { name: 'email', label: 'Email', placeholder: 'Enter your email' },
          { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password' },
          {
            name: 'role',
            label: 'Role',
            type: 'select',
            placeholder: 'Select role',
            options: [
              { label: 'Student', value: 'student' },
              { label: 'Staff', value: 'staff' },
            ],
          },
        ]}
        values={formData}
        errors={errors}
        apiError={apiError}
        isLoading={isLoading}
        onChange={handleChange}
        onSubmit={handleSubmit}
        buttonLabel="Sign Up"
        footerContent={
          <Button type="button" variant="text" onClick={() => navigate('/auth/student-login')}>
            Back to Login
          </Button>
        }
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default Signup
