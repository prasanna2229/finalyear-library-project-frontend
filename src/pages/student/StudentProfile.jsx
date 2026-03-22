import { Avatar, Box, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import PageHeader from '../../components/PageHeader'
import { profileDetails } from '../../data/mockData'

function StudentProfile() {
  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Student"
        title="Profile"
        subtitle="View your academic and library account details in one place."
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={2} alignItems="center" textAlign="center">
                <Avatar sx={{ width: 92, height: 92, bgcolor: 'primary.main', fontSize: 32 }}>
                  A
                </Avatar>
                <Box>
                  <Typography variant="h5">Aarav Patel</Typography>
                  <Typography color="text.secondary">Student Member</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent>
              <Stack spacing={2.25}>
                {profileDetails.map((item) => (
                  <Box
                    key={item.label}
                    sx={{
                      p: 2,
                      borderRadius: "12px",
                      bgcolor: 'background.default',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Typography variant="subtitle2" color="text.secondary">
                      {item.label}
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      {item.value}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}

export default StudentProfile
