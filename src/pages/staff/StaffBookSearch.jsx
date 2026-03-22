import { Alert, Box, CircularProgress, Stack, TableCell, TableRow } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import DataTableCard from '../../components/DataTableCard'
import PageHeader from '../../components/PageHeader'
import SearchToolbar from '../../components/SearchToolbar'
import StatusChip from '../../components/StatusChip'
import api from '../../services/api'
import { useToast } from '../../components/common/Toast'

function StaffBookSearch() {
  const { showToast } = useToast()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/books')
        setBooks(response.data)
        setError('')
      } catch (fetchError) {
        setError('Failed to load books')
        showToast('Something went wrong', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [showToast])

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const searchMatch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      const filterMatch = filter ? book.category.toLowerCase().includes(filter.toLowerCase()) : true
      return searchMatch && filterMatch
    })
  }, [books, search, filter])

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Staff"
        title="Book Search"
        subtitle="Find books quickly before issuing, returning, or renewing them."
      />
      <SearchToolbar
        searchValue={search}
        filterValue={filter}
        onSearchChange={(event) => setSearch(event.target.value)}
        onFilterChange={(event) => setFilter(event.target.value)}
        secondaryPlaceholder="Category"
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <DataTableCard
          title="Inventory Results"
          subtitle="Books fetched from the backend."
          columns={['Title', 'Author', 'Category', 'Quantity', 'Status']}
          rows={filteredBooks}
          emptyTitle="No Books Found"
          renderRow={(row) => (
            <TableRow key={row._id} hover>
              <TableCell>{row.title}</TableCell>
              <TableCell>{row.author}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.quantity}</TableCell>
              <TableCell>
                <StatusChip value={row.quantity > 0 ? 'Available' : 'Issued'} />
              </TableCell>
            </TableRow>
          )}
        />
      )}
    </Stack>
  )
}

export default StaffBookSearch
