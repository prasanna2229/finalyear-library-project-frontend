import { Alert, Box, Button, CircularProgress, Stack, TableCell, TableRow } from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function AdminStaff() {
  const { showToast } = useToast()
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchStaff = async (showFailureToast = true) => {
    try {
      setLoading(true)
      const response = await api.get('/api/admin/staff')
      setStaff(response.data)
      setError('')
    } catch (fetchError) {
      setError('Failed to load staff')
      if (showFailureToast) {
        showToast('Something went wrong', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStaff()
  }, [])

  const handleApprove = async (id) => {
    try {
      await api.patch(`/api/admin/approve/${id}`)
      showToast('Staff approved successfully', 'success')
      fetchStaff(false)
    } catch (approveError) {
      showToast('Something went wrong', 'error')
    }
  }

  const handleToggleStatus = async (id) => {
    try {
      await api.patch(`/api/admin/deactivate/${id}`)
      showToast('User deactivated successfully', 'success')
      fetchStaff(false)
    } catch (toggleError) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Staff"
        subtitle="Approve staff accounts and monitor access readiness."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <DataTableCard
          title="Staff List"
          subtitle="Staff members fetched from the admin API."
          columns={['Name', 'Email', 'Status', 'Approve', 'Active']}
          rows={staff}
          emptyTitle="No Staff Found"
          renderRow={(row) => (
            <TableRow key={row._id} hover>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.isApproved ? 'Approved' : 'Pending'}</TableCell>
              <TableCell>
                <Button
                  size="small"
                  disabled={row.isApproved}
                  onClick={() => handleApprove(row._id)}
                >
                  {row.isApproved ? 'Approved' : 'Approve User'}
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

export default AdminStaff
