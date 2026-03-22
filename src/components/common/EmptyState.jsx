import { Box, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

function EmptyState({ title = 'No Records Found' }) {
  return (
    <Stack
      spacing={2}
      alignItems="center"
      justifyContent="center"
      sx={{ py: 8, px: 3, textAlign: 'center', color: 'text.secondary' }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          borderRadius: 3,
          bgcolor: alpha('#94a3b8', 0.12),
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 22,
            border: '2px solid',
            borderColor: alpha('#94a3b8', 0.32),
            borderRadius: 2,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            left: 34,
            right: 34,
            top: 38,
            height: 8,
            borderRadius: 2,
            bgcolor: alpha('#94a3b8', 0.35),
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            left: 34,
            right: 44,
            top: 56,
            height: 8,
            borderRadius: 2,
            bgcolor: alpha('#94a3b8', 0.28),
          }}
        />
      </Box>
      <Typography variant="h6" sx={{ color: 'text.secondary' }}>
        {title}
      </Typography>
    </Stack>
  )
}

export default EmptyState
