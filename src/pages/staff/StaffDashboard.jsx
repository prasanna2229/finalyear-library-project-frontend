import { Alert, Box, CircularProgress, Grid, Stack, TableCell, TableRow } from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import StatusChip from '../../components/StatusChip'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StaffDashboard() {
  const { showToast } = useToast()
  const [books, setBooks] = useState([])
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const [booksResponse, issuesResponse] = await Promise.all([
          api.get('/api/books'),
          api.get('/api/issue'),
        ])
        setBooks(booksResponse.data)
        setIssues(issuesResponse.data)
        setError('')
      } catch (fetchError) {
        setError('Failed to load staff dashboard')
        showToast('Something went wrong', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [showToast])

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Staff"
        title="Library Desk Dashboard"
        subtitle="Monitor daily desk activity, book availability, and circulation requests."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard label="Books Available" value={`${books.length} Titles`} helper="Current catalog titles visible to the staff desk." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard label="Pending Returns" value={`${issues.filter((item) => item.status !== 'returned').length} Records`} helper="Issues currently active in the system." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard label="Overdue Books" value={`${issues.filter((item) => item.status === 'overdue').length} Records`} helper="Books that require immediate follow-up." />
            </Grid>
          </Grid>

          <DataTableCard
            title="Recent Staff Activity"
            subtitle="Quick view of the latest circulation tasks."
            columns={['Student', 'Book', 'Status', 'Issue Date']}
            rows={issues.slice(0, 10)}
            emptyTitle="No Data Found"
            renderRow={(row) => (
              <TableRow key={row._id} hover>
                <TableCell>{row.studentId?.name || 'Unknown'}</TableCell>
                <TableCell>{row.bookId?.title || 'Unknown'}</TableCell>
                <TableCell><StatusChip value={row.status === 'returned' ? 'Returned' : row.status === 'overdue' ? 'Overdue' : 'Issued'} /></TableCell>
                <TableCell>{new Date(row.issueDate).toLocaleDateString()}</TableCell>
              </TableRow>
            )}
          />
        </>
      )}
    </Stack>
  )
}

export default StaffDashboard
