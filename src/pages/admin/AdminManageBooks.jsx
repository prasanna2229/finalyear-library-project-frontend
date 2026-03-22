import { Button, Stack, TableCell, TableRow } from '@mui/material'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import SearchToolbar from '../../components/SearchToolbar'
import { books } from '../../data/mockData'

function AdminManageBooks() {
  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Update / Delete Book"
        subtitle="Review, update, or remove existing catalog entries from the admin panel."
      />
      <SearchToolbar secondaryPlaceholder="Author or status" />
      <DataTableCard
        title="Manage Books"
        subtitle="Use the action buttons to maintain catalog records."
        columns={['Book ID', 'Name', 'Author', 'Category', 'Quantity', 'Actions']}
        rows={books}
        renderRow={(row) => (
          <TableRow key={row.id} hover>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.author}</TableCell>
            <TableCell>{row.category}</TableCell>
            <TableCell>{row.quantity}</TableCell>
            <TableCell>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                <Button size="small" variant="outlined">Update</Button>
                <Button size="small" color="secondary">Delete</Button>
              </Stack>
            </TableCell>
          </TableRow>
        )}
      />
    </Stack>
  )
}

export default AdminManageBooks
