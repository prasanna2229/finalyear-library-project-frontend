import { Box, Card, CardContent, Stack, Typography } from '@mui/material'

function FormCard({ title, subtitle, children, actions }) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6">{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          </Box>
          {children}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="flex-end">
            {actions}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default FormCard
