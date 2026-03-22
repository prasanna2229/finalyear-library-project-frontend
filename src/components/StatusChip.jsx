import { Chip } from '@mui/material'

const colorMap = {
  Available: 'success',
  Issued: 'warning',
  Reserved: 'secondary',
  Overdue: 'error',
  Reminder: 'info',
  'Due Soon': 'warning',
  Returned: 'success',
  Renewed: 'info',
}

function StatusChip({ value }) {
  return <Chip label={value} color={colorMap[value] || 'default'} size="small" />
}

export default StatusChip
