import { Avatar, Box, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

function RoleCard({ title, description, icon, color, onClick }) {
  return (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: `0 26px 56px ${alpha(color, 0.22)}`,
        },
      }}
    >
      <CardActionArea onClick={onClick} sx={{ height: '100%', borderRadius: "12px" }}>
        <CardContent sx={{ p: 3.5 }}>
          <Stack spacing={2.5}>
            <Avatar sx={{ width: 58, height: 58, bgcolor: alpha(color, 0.14), color, fontWeight: 800 }}>
              {icon}
            </Avatar>
            <Box>
              <Typography variant="h5">{title}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.7 }}>
                {description}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default RoleCard
