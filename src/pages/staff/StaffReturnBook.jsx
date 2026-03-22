import { Button, Grid, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import FormCard from '../../components/FormCard'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StaffReturnBook() {
  const { showToast } = useToast()
  const [returnIssueId, setReturnIssueId] = useState('')
  const [renewIssueId, setRenewIssueId] = useState('')
  const [renewDueDate, setRenewDueDate] = useState('')

  const handleReturn = async () => {
    try {
      await api.post('/api/issue/return', { issueId: returnIssueId })
      setReturnIssueId('')
      showToast('Book returned successfully', 'success')
    } catch (error) {
      showToast('Something went wrong', 'error')
    }
  }

  const handleRenew = async () => {
    try {
      await api.patch(`/api/issue/renew/${renewIssueId}`, {
        dueDate: renewDueDate,
      })
      setRenewIssueId('')
      setRenewDueDate('')
      showToast('Book renewed successfully', 'success')
    } catch (error) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Staff"
        title="Return / Renew Book"
        subtitle="Process returns and renewals with connected issue APIs."
      />
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <FormCard
            title="Return Book"
            subtitle="Return an issued book using the issue record ID."
            actions={<Button color="secondary" onClick={handleReturn}>Return Book</Button>}
          >
            <TextField label="Issue ID" value={returnIssueId} onChange={(event) => setReturnIssueId(event.target.value)} placeholder="Enter issue ID" />
          </FormCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <FormCard
            title="Renew Book"
            subtitle="Extend the due date for an issued book."
            actions={<Button variant="outlined" onClick={handleRenew}>Renew Book</Button>}
          >
            <TextField label="Issue ID" value={renewIssueId} onChange={(event) => setRenewIssueId(event.target.value)} placeholder="Enter issue ID" />
            <TextField label="New Due Date" type="date" value={renewDueDate} onChange={(event) => setRenewDueDate(event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
          </FormCard>
        </Grid>
      </Grid>
    </Stack>
  )
}

export default StaffReturnBook
