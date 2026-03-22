import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import AuthFormCard from '../../components/AuthFormCard'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'

function StaffLogin() {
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
      title="Staff Login"
      overline="Staff Access"
      description="Sign in with your email and password to access circulation tools and book operations."
      infoTitle="Handle library circulation."
      infoDescription="Issue books, process returns, and keep daily library desk operations running smoothly."
      highlights={[
        { title: 'Manage Issues', description: 'Support student book issues and renewals with authenticated access.' },
        { title: 'Live Overview', description: 'Monitor recent desk activity and book availability from one workspace.' },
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

export default StaffLogin
