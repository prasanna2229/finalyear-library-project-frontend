import { Alert, Avatar, Box, Button, Card, CardContent, CircularProgress, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/PageHeader'
import StatusChip from '../../components/StatusChip'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StudentNotifications() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchIssues = async (showFailureToast = true) => {
    try {
      setLoading(true)
      const response = await api.get(`/api/issue/student/${user.id}`)
      setIssues(response.data)
      setError('')
    } catch (fetchError) {
      setError('Failed to load notifications')
      if (showFailureToast) {
        showToast('Something went wrong', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.id) {
      fetchIssues()
    }
  }, [user?.id])

  const overdueIssues = useMemo(
    () =>
      issues.filter((item) => {
        const dueDate = new Date(item.dueDate)
        return item.status === 'overdue' || dueDate < new Date()
      }),
    [issues],
  )

  const handleReturn = async (issueId) => {
    try {
      await api.post('/api/issue/return', { issueId })
      showToast('Book returned successfully', 'success')
      fetchIssues(false)
    } catch (returnError) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Student"
        title="Notifications"
        subtitle="Stay on top of overdue books and return reminders."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && overdueIssues.length === 0 && <EmptyState title="No Records Found" />}

      {!loading && !error && overdueIssues.length > 0 && (
        <Grid container spacing={2.5}>
          {overdueIssues.map((item) => (
            <Grid key={item._id} size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack spacing={2.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 44, height: 44, bgcolor: 'error.main' }}>
                          {item.title.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="h6">{item.title}</Typography>
                          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Due on {new Date(item.dueDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Stack>
                      <StatusChip value="Overdue" />
                    </Stack>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      This book is overdue. Please return it as soon as possible to avoid additional issues.
                    </Typography>
                    <Button sx={{ alignSelf: 'flex-start' }} onClick={() => handleReturn(item._id)}>
                      Return Book
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Stack>
  )
}

export default StudentNotifications
