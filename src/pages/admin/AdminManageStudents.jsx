import { Alert, Box, Button, CircularProgress, Stack, TableCell, TableRow } from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function AdminManageStudents() {
  const { showToast } = useToast()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchUsers = async (showFailureToast = true) => {
    try {
      setLoading(true)
      const response = await api.get('/api/admin/users')
      setUsers(response.data.filter((user) => user.role !== 'admin'))
      setError('')
    } catch (fetchError) {
      setError('Failed to load users')
      if (showFailureToast) {
        showToast('Something went wrong', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleApprove = async (id) => {
    try {
      await api.patch(`/api/admin/approve/${id}`)
      showToast('User approved successfully', 'success')
      fetchUsers(false)
    } catch (approveError) {
      showToast('Something went wrong', 'error')
    }
  }

  const handleToggleStatus = async (id) => {
    try {
      await api.patch(`/api/admin/deactivate/${id}`)
      showToast('User deactivated successfully', 'success')
      fetchUsers(false)
    } catch (toggleError) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="User Management"
        subtitle="Approve and manage student and staff accounts."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <DataTableCard
          title="Users List"
          subtitle="All non-admin users fetched from the backend."
          columns={['Name', 'Email', 'Role', 'Status', 'Approve', 'Active']}
          rows={users}
          emptyTitle="No Data Found"
          renderRow={(row) => (
            <TableRow key={row._id} hover>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell sx={{ textTransform: 'capitalize' }}>{row.role}</TableCell>
              <TableCell>{row.isApproved ? 'Approved' : 'Pending'}</TableCell>
              <TableCell>
                <Button size="small" disabled={row.isApproved} onClick={() => handleApprove(row._id)}>
                  {row.isApproved ? 'Approved' : 'Approve'}
                </Button>
              </TableCell>
              <TableCell>
                <Button size="small" variant="outlined" onClick={() => handleToggleStatus(row._id)}>
                  {row.isActive ? 'Deactivate' : 'Activate'}
                </Button>
              </TableCell>
            </TableRow>
          )}
        />
      )}
    </Stack>
  )
}

export default AdminManageStudents
