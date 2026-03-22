import { Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material'
import { glassCardSx } from '../theme'

function LoginCard({ role, fields, submitLabel, helperText }) {
  return (
    <Card sx={{ ...glassCardSx, maxWidth: 760, mx: 'auto' }}>
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.14em' }}>
              {role}
            </Typography>
            <Typography variant="h4" sx={{ mt: 0.5 }}>
              {role} Login
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {helperText}
            </Typography>
          </Box>
          <Grid container spacing={2}>
            {fields.map((field) => (
              <Grid key={field.label} size={{ xs: 12, md: field.full ? 12 : 6 }}>
                <TextField
                  label={field.label}
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                />
              </Grid>
            ))}
          </Grid>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', sm: 'center' }}
          >
            <Typography color="text.secondary">Demo UI only. Authentication is not connected to a backend.</Typography>
            <Button size="large">{submitLabel}</Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default LoginCard
