import { Alert, Box, Button, CircularProgress, Stack, TableCell, TableRow } from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StudentIssuedBooks() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchIssuedBooks = async (showFailureToast = true) => {
    try {
      setLoading(true)
      const response = await api.get(`/api/issue/student/${user.id}`)
      setIssues(response.data)
      setError('')
    } catch (fetchError) {
      setError('Failed to load issued books')
      if (showFailureToast) {
        showToast('Something went wrong', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.id) {
      fetchIssuedBooks()
    }
  }, [user?.id])

  const handleReturn = async (issueId) => {
    try {
      await api.post('/api/issue/return', { issueId })
      showToast('Book returned successfully', 'success')
      fetchIssuedBooks(false)
    } catch (returnError) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Student"
        title="Issued Books"
        subtitle="Track issue dates and due dates, and return books from this page."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <DataTableCard
          title="Your Borrowed Books"
          subtitle="Books currently issued to your account."
          columns={['Title', 'Author', 'Issue Date', 'Due Date', 'Action']}
          rows={issues}
          emptyTitle="No Records Found"
          renderRow={(row) => (
            <TableRow key={row._id} hover>
              <TableCell>{row.title}</TableCell>
              <TableCell>{row.author}</TableCell>
              <TableCell>{new Date(row.issueDate).toLocaleDateString()}</TableCell>
              <TableCell>{new Date(row.dueDate).toLocaleDateString()}</TableCell>
              <TableCell sx={{ py: 1.75 }}>
                <Button size="small" onClick={() => handleReturn(row._id)}>
                  Return
                </Button>
              </TableCell>
            </TableRow>
          )}
        />
      )}
    </Stack>
  )
}

export default StudentIssuedBooks
