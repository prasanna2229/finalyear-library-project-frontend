import { useState } from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { alpha, useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { getUserRole } from '../services/storage'
import LogoutDialog from '../components/common/LogoutDialog'

const drawerWidth = 290

function DashboardLayout({ title, subtitle, navItems, accent, topbarName }) {
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useTheme()
  const { logout, user } = useAuth()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [open, setOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)

  const handleNavigate = (path, isLogout = false) => {
    if (isLogout) {
      setLogoutOpen(true)
      setOpen(false)
      return
    }
    navigate(path)
    setOpen(false)
  }

  const getLogoutPath = () => {
    const role = user?.role || getUserRole()

    if (role === 'admin') return '/auth/admin-login'
    if (role === 'staff') return '/auth/staff-login'
    return '/auth/student-login'
  }

  const handleConfirmLogout = () => {
    logout()
    setLogoutOpen(false)
    navigate(getLogoutPath())
  }

  const regularItems = navItems.filter((item) => !item.isLogout)
  const logoutItem = navItems.find((item) => item.isLogout)

  const drawerContent = (
    <Box sx={{ p: 2.5, bgcolor: '#163536', color: '#f4fffe' }}>
      <Stack spacing={3} sx={{ height: '100%' }}>
        <Box sx={{ px: 1, pt: 1 }}>
          <Typography variant="overline" sx={{ letterSpacing: '0.18em', color: '#7deadd' }}>
            SVN College Library
          </Typography>
          <Typography variant="h5" sx={{ mt: 1 }}>
            {title}
          </Typography>
          <Typography sx={{ mt: 1.25, color: alpha('#f4fffe', 0.72), lineHeight: 1.7 }}>
            {subtitle}
          </Typography>
        </Box>

        <List sx={{ py: 0 }}>
          {regularItems.map((item) => {
            const active = location.pathname === item.path

            return (
              <ListItemButton
                key={item.label}
                onClick={() => handleNavigate(item.path)}
                sx={{
                  mb: 1.25,
                  px: 1.75,
                  py: 1.5,
                  borderRadius: '12px',
                  alignItems: 'flex-start',
                  bgcolor: active ? alpha('#7deadd', 0.16) : 'transparent',
                  color: '#f4fffe',
                  '&:hover': {
                    bgcolor: active ? alpha('#7deadd', 0.2) : alpha('#ffffff', 0.08),
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  secondary={item.caption}
                  primaryTypographyProps={{ fontWeight: active ? 700 : 500 }}
                  secondaryTypographyProps={{ color: alpha('#f4fffe', 0.68), sx: { mt: 0.5 } }}
                />
              </ListItemButton>
            )
          })}
        </List>

        <Box sx={{ mt: 'auto' }}>
          <Divider sx={{ borderColor: alpha('#ffffff', 0.12), mb: 2.5 }} />
          {logoutItem && (
            <List sx={{ py: 0, mb: 2.5 }}>
              <ListItemButton
                onClick={() => handleNavigate(logoutItem.path, true)}
                sx={{
                  px: 1.75,
                  py: 1.5,
                  borderRadius: '12px',
                  alignItems: 'flex-start',
                  color: '#f4fffe',
                  '&:hover': {
                    bgcolor: alpha('#ffffff', 0.08),
                  },
                }}
              >
                <ListItemText
                  primary={logoutItem.label}
                  secondary={logoutItem.caption}
                  primaryTypographyProps={{ fontWeight: 600 }}
                  secondaryTypographyProps={{ color: alpha('#f4fffe', 0.68), sx: { mt: 0.5 } }}
                />
              </ListItemButton>
            </List>
          )}
          <Box sx={{ p: 2.25, borderRadius: "12px", bgcolor: alpha('#ffffff', 0.08) }}>
            <Typography variant="subtitle1">Today&apos;s Focus</Typography>
            <Typography sx={{ color: alpha('#f4fffe', 0.72), mt: 1, lineHeight: 1.7 }}>
              Maintain circulation flow, reduce overdue returns, and keep the library catalog updated.
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        color="transparent"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          borderBottom: '1px solid',
          borderColor: 'divider',
          backdropFilter: 'blur(14px)',
          bgcolor: alpha('#f3f7f6', 0.84),
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 3 }, py: 0.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            {isMobile && (
              <IconButton onClick={() => setOpen(true)} edge="start">
                <Box sx={{ width: 20, height: 2, bgcolor: 'text.primary', boxShadow: '0 6px 0 #172426, 0 -6px 0 #172426' }} />
              </IconButton>
            )}
            <Box>
              <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
                {title}
              </Typography>
              <Typography variant="h6">{subtitle}</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Chip label={accent} color="primary" />
            <Avatar sx={{ bgcolor: 'secondary.main' }}>
              {user?.name?.charAt(0) || topbarName?.charAt(0) || title.charAt(0)}
            </Avatar>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={open}
          onClose={() => setOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', border: 'none' },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', border: 'none' },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, px: { xs: 2, md: 4 }, py: { xs: 2.5, md: 4 }, mt: 10 }}>
        <Outlet />
      </Box>

      <LogoutDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </Box>
  )
}

export default DashboardLayout
