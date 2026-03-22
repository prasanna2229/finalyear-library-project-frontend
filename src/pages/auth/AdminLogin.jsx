import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthFormCard from '../../components/AuthFormCard'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'

function AdminLogin() {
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
      title="Admin Login"
      overline="Admin Access"
      description="Sign in with your email and password to manage books, students, staff, and reports."
      infoTitle="Control the library system."
      infoDescription="Maintain inventory records, update user accounts, and review performance snapshots from one secure admin portal."
      highlights={[
        { title: 'Book Control', description: 'Add, update, and manage book stock with authenticated admin access.' },
        { title: 'Reports View', description: 'Track overdue counts, registrations, and activity trends quickly.' },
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
    />
  )
}

export default AdminLogin
