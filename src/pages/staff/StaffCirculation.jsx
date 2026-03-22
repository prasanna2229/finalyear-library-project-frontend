import { Button, Grid, Stack, TableCell, TableRow, TextField } from '@mui/material'
import DataTableCard from '../../components/DataTableCard'
import FormCard from '../../components/FormCard'
import PageHeader from '../../components/PageHeader'
import StatusChip from '../../components/StatusChip'

const rows = [
  { id: 'BK-102', student: 'Aarav Patel', action: 'Issue', status: 'Issued' },
  { id: 'BK-087', student: 'Diya Sharma', action: 'Return', status: 'Returned' },
  { id: 'BK-111', student: 'Rohan Verma', action: 'Renew', status: 'Renewed' },
]

function StaffCirculation() {
  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Staff"
        title="Issue / Return / Renew"
        subtitle="Use the circulation panel to handle student requests and manage borrowing workflow."
      />
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <FormCard
            title="Issue Book"
            subtitle="Create a new issue request for a student."
            actions={<Button>Issue Book</Button>}
          >
            <TextField label="Student Name" placeholder="Enter student name" />
            <TextField label="Roll No" placeholder="Enter roll number" />
            <TextField label="Book ID" placeholder="Enter book ID" />
            <TextField label="Issue Date" type="date" slotProps={{ inputLabel: { shrink: true } }} />
          </FormCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <FormCard
            title="Return Book"
            subtitle="Record returned books and clear due items."
            actions={<Button color="secondary">Return Book</Button>}
          >
            <TextField label="Roll No" placeholder="Enter roll number" />
            <TextField label="Book ID" placeholder="Enter book ID" />
            <TextField label="Return Date" type="date" slotProps={{ inputLabel: { shrink: true } }} />
          </FormCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <FormCard
            title="Renew Book"
            subtitle="Extend borrowing duration for eligible books."
            actions={<Button variant="outlined">Renew Book</Button>}
          >
            <TextField label="Roll No" placeholder="Enter roll number" />
            <TextField label="Book ID" placeholder="Enter book ID" />
            <TextField label="New Due Date" type="date" slotProps={{ inputLabel: { shrink: true } }} />
          </FormCard>
        </Grid>
      </Grid>
      <DataTableCard
        title="Recent Staff Actions"
        subtitle="A visual ledger of recent transactions."
        columns={['Book ID', 'Student', 'Action', 'Status']}
        rows={rows}
        renderRow={(row) => (
          <TableRow key={`${row.id}-${row.action}`} hover>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.student}</TableCell>
            <TableCell>{row.action}</TableCell>
            <TableCell><StatusChip value={row.status} /></TableCell>
          </TableRow>
        )}
      />
    </Stack>
  )
}

export default StaffCirculation
