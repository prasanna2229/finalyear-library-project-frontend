import { Card, CardContent, Typography } from '@mui/material'

function StatCard({ label, value, helper }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography color="text.secondary" sx={{ mb: 1 }}>
          {label}
        </Typography>
        <Typography variant="h4">{value}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {helper}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default StatCard
