import { Button, Card, CardContent, Grid, TextField } from '@mui/material'

function SearchToolbar({
  placeholder = 'Search books by title, author, or ID',
  secondaryPlaceholder = 'Category',
  searchValue = '',
  filterValue = '',
  onSearchChange,
  onFilterChange,
  actionLabel = 'Search',
  onActionClick,
}) {
  return (
    <Card>
      <CardContent>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 7 }}>
            <TextField
              label="Search"
              placeholder={placeholder}
              value={searchValue}
              onChange={onSearchChange}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              label="Filter"
              placeholder={secondaryPlaceholder}
              value={filterValue}
              onChange={onFilterChange}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Button fullWidth sx={{ height: '100%' }} onClick={onActionClick}>
              {actionLabel}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default SearchToolbar
