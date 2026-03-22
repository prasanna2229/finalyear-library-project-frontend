import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import AuthFormCard from '../../components/AuthFormCard'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'

function StudentLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  })
  const [apiError, setApiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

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
      email: '',
      password: '',
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required'
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required'
    }

    return nextErrors
  }

  const navigateByRole = (role) => {
    if (role === 'admin') navigate('/admin/dashboard')
    if (role === 'student') navigate('/student/dashboard')
    if (role === 'staff') navigate('/staff/dashboard')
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
      const response = await login(formData)
      showToast('Login successful', 'success')
      navigateByRole(response.user.role)
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.'
      setApiError(message)
      showToast(message === 'User not found' ? 'Invalid credentials' : message, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthFormCard
      title="Student Login"
      overline="Student Access"
      description="Sign in with your email and password to continue to the student dashboard."
      infoTitle="Manage your library journey."
      infoDescription="Track due dates, search the catalog, and stay on top of notifications with one clean login experience."
      highlights={[
        { title: 'Search Books', description: 'Quickly browse the latest catalog and book availability.' },
        { title: 'Stay Organized', description: 'View issued titles and return reminders from a single panel.' },
      ]}
      fields={[
        { name: 'email', label: 'Email', placeholder: 'Enter your email' },
        { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password' },
      ]}
      values={formData}
      errors={errors}
      isLoading={isLoading}
      onChange={handleChange}
      onSubmit={handleSubmit}
      buttonLabel="Sign In"
      footerContent={
        <Button type="button" variant="text" onClick={() => navigate('/auth/signup')}>
          Create Account
        </Button>
      }
    />
  )
}

export default StudentLogin
