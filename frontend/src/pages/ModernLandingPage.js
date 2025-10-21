import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  IconButton,
  TextField,
  Paper,
  Divider,
  Rating,
  LinearProgress,
  Badge,
  Menu,
  MenuItem,
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';
import {
  MedicalServices,
  PlayArrow,
  Language,
  LocationOn,
  Assignment,
  EventAvailable,
  Security,
  Speed,
  Translate,
  VoiceChat,
  SignalWifi4Bar,
  Apple,
  Android,
  Phone,
  Email,
  LocationCity,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
  CheckCircle,
  Star,
  AccessTime,
  Group,
  TrendingUp,
  Shield,
  Lock,
  Verified,
  Send,
  Mic,
  Close,
} from '@mui/icons-material';

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #00BCD4 0%, #26C6DA 100%)',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  },
}));

const ChatInterface = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px',
  padding: theme.spacing(3),
  border: '1px solid rgba(255, 255, 255, 0.2)',
  maxHeight: '400px',
  overflow: 'hidden',
}));

const ModernLandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [languageAnchor, setLanguageAnchor] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', message: "नमस्ते! मैं आपका स्वास्थ्य सहायक हूँ। आप कैसा महसूस कर रहे हैं?" }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');

  // Navigation handlers
  const handleLanguageClick = (event) => setLanguageAnchor(event.currentTarget);
  const handleLanguageClose = () => setLanguageAnchor(null);
  const handleStartDiagnosis = () => window.open('/chatbot', '_blank');

  // Chat handlers
  const handleSendMessage = () => {
    if (currentMessage.trim()) {
      setChatMessages([...chatMessages, { type: 'user', message: currentMessage }]);
      setCurrentMessage('');
      // Simulate AI response
      setTimeout(() => {
        setChatMessages(prev => [...prev, { 
          type: 'bot', 
          message: 'I understand. Let me ask a few more questions to help assess your condition...' 
        }]);
      }, 1000);
    }
  };

  return (
    <Box>
      {/* Navigation */}
      <Box sx={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.1)',
      }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            py: 2,
            px: { xs: 2, sm: 0 }
          }}>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar sx={{ 
                bgcolor: '#667eea', 
                mr: 2,
                width: 40,
                height: 40
              }}>
                <MedicalServices />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="bold" color="primary">
                  ArogoAI
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Healthcare Simplified
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Button color="inherit">Features</Button>
                <Button color="inherit">How It Works</Button>
                <Button color="inherit">For Patients</Button>
                <Button color="inherit">For Doctors</Button>
                <Button color="inherit">Trust & Security</Button>
              </Box>
            )}

            {/* Right side actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                startIcon={<Language />}
                onClick={handleLanguageClick}
                size="small"
                sx={{ 
                  color: 'text.primary',
                  textTransform: 'none',
                  fontSize: '0.85rem'
                }}
              >
                English
              </Button>
              <Menu
                anchorEl={languageAnchor}
                open={Boolean(languageAnchor)}
                onClose={handleLanguageClose}
              >
                <MenuItem onClick={handleLanguageClose}>English</MenuItem>
                <MenuItem onClick={handleLanguageClose}>हिंदी</MenuItem>
                <MenuItem onClick={handleLanguageClose}>বাংলা</MenuItem>
              </Menu>
              
              <AnimatedButton
                variant="contained"
                onClick={handleStartDiagnosis}
                sx={{
                  background: '#00BCD4',
                  color: 'white',
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    background: '#0097A7',
                  }
                }}
              >
                Start Diagnosis
              </AnimatedButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="xl" sx={{
          position: 'relative',
          zIndex: 2,
          pt: { xs: 12, md: 8 },
          pb: { xs: 4, md: 6 },
          px: { xs: 3, md: 4 }
        }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6} lg={6}>
              <Box sx={{ mb: { xs: 3, md: 4 } }}>
                <Chip
                  label="AI-Powered Healthcare"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 400,
                    fontSize: '0.875rem',
                    px: 2,
                    py: 0.5,
                    mb: 3,
                    borderRadius: 4,
                    border: '1px solid rgba(255,255,255,0.3)',
                  }}
                />
              </Box>
              <Box>
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 700,
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                    lineHeight: 1.1,
                    mb: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Skip the Queue.
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    color: '#FFC107',
                    fontWeight: 700,
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                    lineHeight: 1.1,
                    mb: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Smarter Pre-Diagnosis.
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 700,
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                    lineHeight: 1.1,
                    mb: 3,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Faster Care.
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: 'white',
                  mb: 4,
                  lineHeight: 1.6,
                  maxWidth: 500,
                  fontSize: { xs: '1.1rem', md: '1.2rem' },
                  fontWeight: 400,
                  opacity: 0.95
                }}
              >
                Get instant AI-powered health assessments and connect with nearby doctors in your local language. Reducing waiting times for healthcare in Tier 2 & 3 cities across India.
              </Typography>
              <Box sx={{
                display: 'flex',
                gap: 2,
                mb: 6,
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'flex-start'
              }}>
                <AnimatedButton
                  variant="contained"
                  size="large"
                  startIcon={<MedicalServices />}
                  onClick={handleStartDiagnosis}
                  sx={{
                    backgroundColor: 'white',
                    color: '#00BCD4',
                    fontWeight: 600,
                    px: 4,
                    py: 2,
                    fontSize: '1rem',
                    borderRadius: 2,
                    textTransform: 'none',
                    minHeight: 48,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
                    }
                  }}
                >
                  Start Free Diagnosis
                </AnimatedButton>
                <AnimatedButton
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrow />}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    fontWeight: 600,
                    px: 4,
                    py: 2,
                    fontSize: '1rem',
                    borderRadius: 2,
                    textTransform: 'none',
                    borderWidth: 2,
                    minHeight: 48,
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    }
                  }}
                >
                  Watch Demo
                </AnimatedButton>
              </Box>
              {/* Trust indicators */}
              <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Shield sx={{ color: 'white', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ color: 'white', fontSize: '0.9rem' }}>
                    100% Private & Secure
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Language sx={{ color: 'white', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ color: 'white', fontSize: '0.9rem' }}>
                    10+ Regional Languages
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTime sx={{ color: 'white', fontSize: 18 }} />
                  <Typography variant="body2" sx={{ color: 'white', fontSize: '0.9rem' }}>
                    24/7 Available
                  </Typography>
                </Box>
              </Box>
            </Grid>
            {/* Chat Interface Demo */}
            <Grid item xs={12} md={6} lg={6} sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' }, alignItems: 'center', mt: { xs: 6, md: 0 } }}>
              <Box sx={{ width: { xs: '100%', sm: 400, md: 450, lg: 500 }, maxWidth: 500 }}>
                <ChatInterface sx={{
                  maxWidth: '100%',
                  backgroundColor: 'white',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                  borderRadius: 3,
                  p: 0,
                  overflow: 'hidden',
                  border: 'none'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', p: 2.5, pb: 1.5, backgroundColor: 'white' }}>
                    <Avatar sx={{ bgcolor: '#00BCD4', color: 'white', mr: 2, width: 40, height: 40 }}>
                      <MedicalServices />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" fontWeight="600" color="#333" sx={{ fontSize: '1rem' }}>
                        ArogoAI Assistant
                      </Typography>
                      <Typography variant="caption" color="#4CAF50" sx={{ fontSize: '0.85rem', fontWeight: 500 }}>
                        Online
                      </Typography>
                    </Box>
                    <Box sx={{ bgcolor: '#FFC107', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <AccessTime sx={{ fontSize: 18, color: '#333' }} />
                    </Box>
                  </Box>
                  <Divider sx={{ mb: 0 }} />
                  <Box sx={{ p: 2.5, minHeight: 200, backgroundColor: 'white' }}>
                    {chatMessages.map((msg, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                          mb: 2,
                          alignItems: 'flex-start'
                        }}
                      >
                        {msg.type === 'bot' && (
                          <Avatar sx={{ bgcolor: '#00BCD4', color: 'white', width: 32, height: 32, mr: 1.5, mt: 0.5 }}>
                            <MedicalServices sx={{ fontSize: 16 }} />
                          </Avatar>
                        )}
                        <Paper
                          sx={{
                            p: 2,
                            maxWidth: '75%',
                            backgroundColor: msg.type === 'user' ? '#00BCD4' : '#f5f5f5',
                            color: msg.type === 'user' ? 'white' : '#333',
                            borderRadius: 2.5,
                            fontWeight: 400,
                            fontSize: '0.9rem',
                            lineHeight: 1.4,
                            boxShadow: 'none',
                            border: msg.type === 'bot' ? '1px solid #e0e0e0' : 'none'
                          }}
                        >
                          <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4 }}>
                            {msg.message}
                          </Typography>
                        </Paper>
                      </Box>
                    ))}
                    <Box sx={{ mt: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                        <Avatar sx={{ bgcolor: '#00BCD4', color: 'white', width: 32, height: 32, mr: 1.5, mt: 0.5 }}>
                          <MedicalServices sx={{ fontSize: 16 }} />
                        </Avatar>
                        <Paper sx={{ 
                          p: 2, 
                          maxWidth: '75%', 
                          backgroundColor: '#f5f5f5', 
                          borderRadius: 2.5,
                          border: '1px solid #e0e0e0',
                          boxShadow: 'none'
                        }}>
                          <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4, color: '#333' }}>
                            I understand. Let me ask a few more questions to help assess your condition...
                          </Typography>
                        </Paper>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 2.5, pt: 0, backgroundColor: 'white', borderTop: '1px solid #e0e0e0' }}>
                    <TextField
                      placeholder="Type your symptoms..."
                      variant="outlined"
                      size="small"
                      fullWidth
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          backgroundColor: '#f8f9fa',
                          border: 'none',
                          '& fieldset': {
                            border: 'none'
                          },
                          '&:hover fieldset': {
                            border: 'none'
                          },
                          '&.Mui-focused fieldset': {
                            border: '2px solid #00BCD4'
                          }
                        },
                        '& .MuiInputBase-input': {
                          fontSize: '0.9rem',
                          py: 1.5
                        }
                      }}
                    />
                    <IconButton
                      sx={{
                        backgroundColor: '#00BCD4',
                        color: 'white',
                        width: 40,
                        height: 40,
                        '&:hover': { backgroundColor: '#0097A7' }
                      }}
                    >
                      <Mic sx={{ fontSize: 20 }} />
                    </IconButton>
                    <IconButton
                      sx={{
                        backgroundColor: '#00BCD4',
                        color: 'white',
                        width: 40,
                        height: 40,
                        '&:hover': { backgroundColor: '#0097A7' }
                      }}
                      onClick={handleSendMessage}
                    >
                      <Send sx={{ fontSize: 20 }} />
                    </IconButton>
                  </Box>
                </ChatInterface>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Features Section Placeholder */}
      <Box sx={{ py: 8, backgroundColor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ mb: 4 }}>
            Coming Soon - Additional Sections
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary">
            Features, mobile showcase, testimonials, and more sections will be added here.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default ModernLandingPage;