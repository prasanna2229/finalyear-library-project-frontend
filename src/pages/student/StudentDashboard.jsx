import { Alert, Box, Button, Card, CardContent, CircularProgress, Grid, Stack, TableCell, TableRow, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import StatusChip from '../../components/StatusChip'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StudentDashboard() {
  const { user } = useAuth()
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
          api.get(`/api/issue/student/${user.id}`),
        ])
        setBooks(booksResponse.data)
        setIssues(issuesResponse.data)
        setError('')
      } catch (fetchError) {
        setError('Failed to load dashboard')
        showToast('Something went wrong', 'error')
      } finally {
        setLoading(false)
      }
    }

    if (user?.id) {
      fetchDashboardData()
    }
  }, [user?.id, showToast])

  const overdueIssues = useMemo(
    () => issues.filter((item) => item.status === 'overdue' || new Date(item.dueDate) < new Date()),
    [issues],
  )

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Student Dashboard"
        title={`Welcome back, ${user?.name || 'Student'}`}
        subtitle="Here is a quick overview of your reading activity, current dues, and recommended actions."
        action={<Button component={Link} to="/student/books">Search Books</Button>}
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
              <StatCard label="Currently Issued" value={`${issues.length} Books`} helper="Books currently issued to your account." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard label="Overdue Alerts" value={`${overdueIssues.length} Alert${overdueIssues.length === 1 ? '' : 's'}`} helper="Items requiring immediate attention." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard label="Available Books" value={`${books.length} Titles`} helper="Books fetched dynamically from the backend catalog." />
            </Grid>
          </Grid>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <DataTableCard
                title="Recently Issued"
                subtitle="A quick view of the books currently borrowed in your account."
                columns={['Title', 'Author', 'Issue Date', 'Due Date', 'Status']}
                rows={issues}
                emptyTitle="No Records Found"
                renderRow={(row) => (
                  <TableRow key={row._id} hover>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.author}</TableCell>
                    <TableCell>{new Date(row.issueDate).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(row.dueDate).toLocaleDateString()}</TableCell>
                    <TableCell><StatusChip value={row.status === 'issued' ? 'Issued' : 'Overdue'} /></TableCell>
                  </TableRow>
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={2.5}>
                    <Box>
                      <Typography variant="h6">Notifications</Typography>
                      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                        Important updates from your library account.
                      </Typography>
                    </Box>
                    {overdueIssues.length === 0 ? (
                      <EmptyState title="No Records Found" />
                    ) : (
                      overdueIssues.map((item) => (
                        <Box
                          key={item._id}
                          sx={{
                            p: 2,
                            borderRadius: '12px',
                            bgcolor: 'background.default',
                            border: '1px solid',
                            borderColor: 'divider',
                          }}
                        >
                          <Typography variant="subtitle1">{item.title}</Typography>
                          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Due on {new Date(item.dueDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      ))
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Stack>
  )
}

export default StudentDashboard
