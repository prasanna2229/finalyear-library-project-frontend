import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material'
import { useEffect, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import LogoutDialog from '../../components/common/LogoutDialog'
import FormCard from '../../components/FormCard'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

const initialForm = {
  title: '',
  author: '',
  category: '',
  quantity: '',
}

function AdminBooks() {
  const { showToast } = useToast()
  const [books, setBooks] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingBook, setEditingBook] = useState(null)
  const [deleteBookId, setDeleteBookId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const fetchBooks = async (showFailureToast = true) => {
    try {
      setLoading(true)
      const response = await api.get('/api/books')
      setBooks(response.data)
      setError('')
    } catch (fetchError) {
      setError('Failed to load books')
      if (showFailureToast) {
        showToast('Something went wrong', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleAddBook = async () => {
    try {
      setSubmitting(true)
      await api.post('/api/books', {
        ...formData,
        quantity: Number(formData.quantity),
      })
      setFormData(initialForm)
      showToast('Book added successfully', 'success')
      fetchBooks(false)
    } catch (submitError) {
      showToast('Something went wrong', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditOpen = (book) => {
    setEditingBook({
      ...book,
      quantity: String(book.quantity),
    })
  }

  const handleEditChange = (event) => {
    const { name, value } = event.target
    setEditingBook((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleUpdateBook = async () => {
    try {
      await api.put(`/api/books/${editingBook._id}`, {
        title: editingBook.title,
        author: editingBook.author,
        category: editingBook.category,
        quantity: Number(editingBook.quantity),
      })
      setEditingBook(null)
      showToast('Book updated successfully', 'success')
      fetchBooks(false)
    } catch (updateError) {
      showToast('Something went wrong', 'error')
    }
  }

  const handleDeleteBook = async () => {
    try {
      await api.delete(`/api/books/${deleteBookId}`)
      showToast('Book deleted successfully', 'success')
      setDeleteBookId(null)
      fetchBooks(false)
    } catch (deleteError) {
      showToast('Something went wrong', 'error')
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Admin"
        title="Books"
        subtitle="Add, update, and delete books with connected API data."
      />

      <FormCard
        title="Add Book"
        subtitle="Create a new catalog entry."
        actions={
          <Button onClick={handleAddBook} disabled={submitting}>
            {submitting ? 'Saving...' : 'Add Book'}
          </Button>
        }
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Title" name="title" value={formData.title} onChange={handleChange} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Author" name="author" value={formData.author} onChange={handleChange} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Category" name="category" value={formData.category} onChange={handleChange} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField label="Quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} />
          </Grid>
        </Grid>
      </FormCard>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <DataTableCard
          title="Books List"
          subtitle="All books fetched from the backend."
          columns={['Title', 'Author', 'Category', 'Quantity', 'Actions']}
          rows={books}
          emptyTitle="No Books Found"
          renderRow={(row) => (
            <TableRow key={row._id} hover>
              <TableCell>{row.title}</TableCell>
              <TableCell>{row.author}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.quantity}</TableCell>
              <TableCell>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  <Button size="small" variant="outlined" onClick={() => handleEditOpen(row)}>
                    Edit
                  </Button>
                  <Button size="small" color="secondary" onClick={() => setDeleteBookId(row._id)}>
                    Delete
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          )}
        />
      )}

      <Dialog open={Boolean(editingBook)} onClose={() => setEditingBook(null)} fullWidth maxWidth="sm">
        <DialogTitle>Edit Book</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField label="Title" name="title" value={editingBook?.title || ''} onChange={handleEditChange} />
            <TextField label="Author" name="author" value={editingBook?.author || ''} onChange={handleEditChange} />
            <TextField label="Category" name="category" value={editingBook?.category || ''} onChange={handleEditChange} />
            <TextField label="Quantity" name="quantity" type="number" value={editingBook?.quantity || ''} onChange={handleEditChange} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button variant="outlined" onClick={() => setEditingBook(null)}>
            Cancel
          </Button>
          <Button onClick={handleUpdateBook}>Update</Button>
        </DialogActions>
      </Dialog>

      <LogoutDialog
        open={Boolean(deleteBookId)}
        onClose={() => setDeleteBookId(null)}
        onConfirm={handleDeleteBook}
      />
    </Stack>
  )
}

export default AdminBooks
