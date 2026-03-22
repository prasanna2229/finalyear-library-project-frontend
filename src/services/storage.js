export const getToken = () => localStorage.getItem('token')
export const getUserRole = () => localStorage.getItem('userRole')

export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const setAuthStorage = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
  localStorage.setItem('userRole', user.role)
}

export const clearAuthStorage = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('userRole')
}

export const logout = () => {
  clearAuthStorage()
}
