import { Alert, Box, Card, CardContent, CircularProgress, Grid, Stack, TableCell, TableRow, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function AdminReports() {
  const { showToast } = useToast()
  const [reports, setReports] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/admin/reports')
        setReports(response.data)
        setError('')
      } catch (fetchError) {
        setError('Failed to load reports')
        showToast('Something went wrong', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [showToast])

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Reports"
        subtitle="Review issued books, overdue books, and recent activity."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && reports && (
        <>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <StatCard label="Issued Books" value={String(reports.issuedBooks)} helper="Books currently issued in the library." />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <StatCard label="Overdue Books" value={String(reports.overdueBooks)} helper="Books requiring overdue follow-up." />
            </Grid>
          </Grid>

          <Card>
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Typography variant="h6">Activity Summary</Typography>
              {reports.activitySummary ? (
                <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
                  {reports.activitySummary}
                </Typography>
              ) : (
                <EmptyState title="No Records Found" />
              )}
            </CardContent>
          </Card>

          <DataTableCard
            title="Recent Issue Activity"
            subtitle="Latest circulation activity from the system."
            columns={['Student', 'Book', 'Status', 'Issue Date', 'Due Date']}
            rows={reports.recentIssues || []}
            emptyTitle="No Records Found"
            renderRow={(row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.student}</TableCell>
                <TableCell>{row.book}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{new Date(row.issueDate).toLocaleDateString()}</TableCell>
                <TableCell>{new Date(row.dueDate).toLocaleDateString()}</TableCell>
              </TableRow>
            )}
          />
        </>
      )}
    </Stack>
  )
}

export default AdminReports
