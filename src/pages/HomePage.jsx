import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import RoleCard from '../components/RoleCard'
import { homeRoles } from '../data/mockData'

function HomePage() {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 24%), radial-gradient(circle at left center, rgba(45, 212, 191, 0.18), transparent 28%), linear-gradient(180deg, #f7fbfb 0%, #eef4f4 100%)',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={5} alignItems="center">
          <Stack spacing={2} alignItems="center" textAlign="center" sx={{ maxWidth: 780 }}>
            <Chip label="SVN College Library Tracking System" color="primary" />
            <Typography variant="h3">Choose your portal</Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.8 }}>
              Access a modern library workspace built for students, staff, and administrators with clean dashboards and responsive navigation.
            </Typography>
            <Button onClick={() => navigate('/auth/student-login')}>Get Started</Button>
          </Stack>
          <Grid container spacing={3} sx={{ width: '100%' }}>
            {homeRoles.map((role) => (
              <Grid key={role.key} size={{ xs: 12, md: 4 }}>
                <RoleCard
                  title={role.title}
                  description={role.description}
                  icon={role.icon}
                  color={role.color}
                  onClick={() => navigate(role.path)}
                />
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  )
}

export default HomePage
