import { Button, Grid, Stack, TextField } from '@mui/material'
import FormCard from '../../components/FormCard'
import PageHeader from '../../components/PageHeader'

function AdminAddBook() {
  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Add Book"
        subtitle="Register new titles and expand your available library inventory."
      />
      <FormCard
        title="Book Details"
        subtitle="Fill in the essential metadata for a new catalog entry."
        actions={
          <>
            <Button variant="outlined">Reset</Button>
            <Button>Add Book</Button>
          </>
        }
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Book ID" placeholder="BK-205" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Name" placeholder="Enter book name" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Author" placeholder="Enter author name" />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField label="Category" placeholder="Programming" />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField label="Quantity" type="number" placeholder="10" />
          </Grid>
        </Grid>
      </FormCard>
    </Stack>
  )
}

export default AdminAddBook
