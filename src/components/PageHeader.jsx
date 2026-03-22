import { Box, Stack, Typography } from '@mui/material'

function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      alignItems={{ xs: 'flex-start', md: 'center' }}
      justifyContent="space-between"
    >
      <Box>
        <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.12em' }}>
          {eyebrow}
        </Typography>
        <Typography variant="h4" sx={{ mt: 0.5 }}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 720 }}>
          {subtitle}
        </Typography>
      </Box>
      {action}
    </Stack>
  )
}

export default PageHeader
