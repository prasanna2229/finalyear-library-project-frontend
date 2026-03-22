import { Alert, Box, Card, CardContent, CircularProgress, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function AdminDashboard() {
  const { showToast } = useToast()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/admin/dashboard')
        setData(response.data)
      } catch (fetchError) {
        setError('Failed to load dashboard data')
        showToast('Something went wrong', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [showToast])

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Library Dashboard"
        subtitle="Track books, users, and circulation data from one connected admin view."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && data && (
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 4, lg: 2.4 }}>
            <StatCard label="Total Books" value={String(data.totalBooks)} helper="Books available in the catalog." />
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 2.4 }}>
            <StatCard label="Total Students" value={String(data.totalStudents)} helper="Registered student accounts." />
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 2.4 }}>
            <StatCard label="Total Staff" value={String(data.totalStaff)} helper="Approved staff accounts." />
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 2.4 }}>
            <StatCard label="Issued Books" value={String(data.issuedBooks)} helper="Books currently issued." />
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 2.4 }}>
            <StatCard label="Overdue Books" value={String(data.overdueBooks)} helper="Books pending immediate attention." />
          </Grid>
        </Grid>
      )}

      {!loading && data && (
        <Card>
          <CardContent sx={{ p: { xs: 2, md: 3 } }}>
            <Typography variant="h6">Admin Summary</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
              Monitor library inventory, approval flow, and issue activity using real-time API-backed dashboard cards.
            </Typography>
          </CardContent>
        </Card>
      )}
    </Stack>
  )
}

export default AdminDashboard
