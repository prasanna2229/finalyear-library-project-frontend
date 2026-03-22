import { Box, Button, Card, CardContent, CircularProgress, Divider, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { glassCardSx } from '../theme'

function AuthFormCard({
  title,
  overline,
  description,
  infoTitle,
  infoDescription,
  highlights,
  fields,
  values,
  errors = {},
  isLoading = false,
  onChange,
  onSubmit,
  buttonLabel,
  footerContent = null,
}) {
  const navigate = useNavigate()

  return (
    <Card sx={{ ...glassCardSx, maxWidth: 860, mx: 'auto', overflow: 'hidden' }}>
      <Grid container>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            sx={{
              height: '100%',
              p: { xs: 3, md: 4 },
              color: '#f6fffd',
              background: 'linear-gradient(180deg, #0f766e 0%, #164e63 100%)',
            }}
          >
            <Stack spacing={3} justifyContent="space-between" sx={{ height: '100%' }}>
              <Box>
                <Typography variant="overline" sx={{ letterSpacing: '0.16em', color: '#99f6e4' }}>
                  {overline}
                </Typography>
                <Typography variant="h4" sx={{ mt: 1 }}>
                  {infoTitle}
                </Typography>
                <Typography sx={{ mt: 2, color: 'rgba(246,255,253,0.8)' }}>
                  {infoDescription}
                </Typography>
              </Box>
              <Stack spacing={2}>
                {highlights.map((item) => (
                  <Box key={item.title}>
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography sx={{ color: 'rgba(246,255,253,0.78)' }}>
                      {item.description}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack component="form" spacing={3} onSubmit={onSubmit}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.14em' }}>
                    SVN College Library Tracking System
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1 }}>
                    {title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {description}
                  </Typography>
                </Box>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={() => navigate('/svn-library')}
                  sx={{ minWidth: 132 }}
                >
                  Home Page
                </Button>
              </Stack>
              <Divider />
              {fields.map((field) => (
                <TextField
                  key={field.name}
                  label={field.label}
                  type={field.type === 'select' ? undefined : field.type || 'text'}
                  name={field.name}
                  value={values[field.name]}
                  onChange={onChange}
                  placeholder={field.placeholder}
                  error={Boolean(errors[field.name])}
                  helperText={errors[field.name] || ' '}
                  select={field.type === 'select'}
                >
                  {field.options?.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              ))}
              <Button type="submit" size="large" sx={{ py: 1.5 }} disabled={isLoading}>
                {isLoading ? <CircularProgress size={22} color="inherit" /> : buttonLabel}
              </Button>
              {footerContent}
            </Stack>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  )
}

export default AuthFormCard
