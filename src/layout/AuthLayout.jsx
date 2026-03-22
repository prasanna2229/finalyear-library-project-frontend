import { Box, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { Outlet } from 'react-router-dom'
import { authCards } from '../data/mockData'

function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(94, 234, 212, 0.35), transparent 28%), linear-gradient(180deg, #f4fbfa 0%, #eef4f4 100%)',
        py: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} alignItems="stretch">
          <Grid size={{ xs: 12, lg: 5 }}>
            <Stack spacing={3} sx={{ height: '100%', justifyContent: 'center' }}>
              <Chip label="Library Tracking System" color="primary" sx={{ alignSelf: 'flex-start', px: 1 }} />
              <Typography variant="h3">
                Smart access for students, staff, and library admins.
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: '1.05rem', maxWidth: 560 }}>
                A clean Material UI experience for book discovery, circulation management, and administrative control.
              </Typography>
              <Grid container spacing={2}>
                {authCards.map((card) => (
                  <Grid key={card.title} size={{ xs: 12, sm: 4, lg: 12 }}>
                    <Card sx={{ bgcolor: alpha('#ffffff', 0.72), backdropFilter: 'blur(14px)' }}>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 1 }}>
                          {card.title}
                        </Typography>
                        <Typography color="text.secondary">{card.body}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Outlet />
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default AuthLayout
