// src/components/Header/index.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar, IconButton } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { 
  MedicalServices, 
  Home, 
  Notifications,
  AccountCircle 
} from '@mui/icons-material';

// Styled Components for Modern Header
const ModernAppBar = styled(AppBar)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 0,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  border: 'none',
  color: theme.palette.text.primary,
  position: 'sticky',
  top: 0,
  zIndex: 1100,
}));

const LogoSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  padding: theme.spacing(1),
  borderRadius: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(79, 195, 247, 0.1)',
    transform: 'scale(1.02)',
  },
}));

const BrandAvatar = styled(Avatar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
  marginRight: theme.spacing(1.5),
  width: 40,
  height: 40,
}));

const ModernButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  textTransform: 'none',
  fontWeight: 600,
  padding: theme.spacing(1, 2),
  margin: theme.spacing(0, 0.5),
  background: 'rgba(79, 195, 247, 0.1)',
  color: '#4FC3F7',
  border: '1px solid rgba(79, 195, 247, 0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
    color: 'white',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 15px rgba(79, 195, 247, 0.3)',
  },
}));

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const isLandingPage = location.pathname === '/landing';

  return (
    <ModernAppBar position="sticky" elevation={0}>
      <Toolbar sx={{ py: 1 }}>
        <LogoSection onClick={() => navigate('/')}>
          <BrandAvatar>
            <MedicalServices sx={{ fontSize: 24 }} />
          </BrandAvatar>
          <Box>
            <Typography variant="h6" component="div" sx={{ 
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.2
            }}>
              ArogoAI
            </Typography>
            <Typography variant="caption" sx={{ 
              color: 'text.secondary',
              fontSize: '0.7rem',
              lineHeight: 1
            }}>
              Healthcare Simplified
            </Typography>
          </Box>
        </LogoSection>
        
        <Box sx={{ flexGrow: 1 }} />
        
        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {!isHomePage && !isLandingPage && (
            <ModernButton 
              startIcon={<Home />}
              onClick={() => navigate('/')}
            >
              Home
            </ModernButton>
          )}
          
          {location.pathname !== '/find-doctors' && (
            <ModernButton 
              onClick={() => navigate('/find-doctors')}
            >
              Find Doctors
            </ModernButton>
          )}

          {/* Notification Icon */}
          <IconButton 
            sx={{ 
              ml: 1,
              background: 'rgba(79, 195, 247, 0.1)',
              '&:hover': { 
                background: 'rgba(79, 195, 247, 0.2)',
                transform: 'scale(1.05)'
              }
            }}
          >
            <Notifications sx={{ color: '#4FC3F7' }} />
          </IconButton>

          {/* Profile Icon */}
          <IconButton 
            sx={{ 
              ml: 1,
              background: 'rgba(79, 195, 247, 0.1)',
              '&:hover': { 
                background: 'rgba(79, 195, 247, 0.2)',
                transform: 'scale(1.05)'
              }
            }}
          >
            <AccountCircle sx={{ color: '#4FC3F7' }} />
          </IconButton>
        </Box>
      </Toolbar>
    </ModernAppBar>
  );
};

export default Header;