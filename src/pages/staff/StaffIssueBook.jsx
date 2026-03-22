import { Button, Grid, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import FormCard from '../../components/FormCard'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

const initialForm = {
  studentId: '',
  bookId: '',
  issueDate: '',
  dueDate: '',
}

function StaffIssueBook() {
  const { showToast } = useToast()
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleIssue = async () => {
    try {
      setLoading(true)
      await api.post('/api/issue', formData)
      setFormData(initialForm)
      showToast('Book issued successfully', 'success')
    } catch (error) {
      showToast('Something went wrong', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Staff"
        title="Issue Book"
        subtitle="Create a new issue request for a student from the circulation desk."
      />
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <FormCard
            title="Issue Details"
            subtitle="Enter student and book details to issue the title."
            actions={<Button onClick={handleIssue}>{loading ? 'Submitting...' : 'Issue Book'}</Button>}
          >
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Student ID" name="studentId" value={formData.studentId} onChange={handleChange} placeholder="Enter student ID" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Book ID" name="bookId" value={formData.bookId} onChange={handleChange} placeholder="Enter book ID" />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Issue Date" name="issueDate" type="date" value={formData.issueDate} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField label="Due Date" name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} />
              </Grid>
            </Grid>
          </FormCard>
        </Grid>
      </Grid>
    </Stack>
  )
}

export default StaffIssueBook
