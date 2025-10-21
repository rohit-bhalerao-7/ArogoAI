// src/pages/LandingPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Paper,
  Chip,
  Rating,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  PlayArrow,
  Apple,
  Language,
  Security,
  Schedule,
  Translate,
  MedicalServices,
  Assignment,
  LocationOn,
  EventAvailable,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
  Email,
  Phone,
  LocationCity,
  Mic,
  Send,
  Star,
} from '@mui/icons-material';

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1565C0 0%, #0277BD 50%, #01579B 100%)',
  minHeight: '90vh',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
}));

const StatsSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
  padding: theme.spacing(6, 0),
  color: 'white',
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'all 0.3s ease-in-out',
  border: 'none',
  borderRadius: theme.spacing(2),
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    '& .feature-icon': {
      transform: 'scale(1.1)',
    },
  },
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  },
}));

const IconWrapper = styled(Box)(({ theme, bgcolor }) => ({
  width: 60,
  height: 60,
  borderRadius: theme.spacing(1.5),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: bgcolor || theme.palette.primary.light,
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease-in-out',
}));

const ChatInterface = styled(Paper)(({ theme }) => ({
  maxWidth: 400,
  backgroundColor: 'white',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(2),
  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
  position: 'relative',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
  },
}));

const PhoneMockup = styled(Box)(({ theme }) => ({
  width: 250,
  height: 500,
  backgroundColor: '#000',
  borderRadius: theme.spacing(4),
  padding: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  border: '8px solid #333',
}));

const PhoneScreen = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '100%',
  backgroundColor: 'white',
  borderRadius: theme.spacing(3),
  overflow: 'hidden',
  position: 'relative',
}));

const ProcessStep = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  position: 'relative',
  '&:not(:last-child)::after': {
    content: '""',
    position: 'absolute',
    top: 30,
    right: -50,
    width: 100,
    height: 2,
    backgroundColor: theme.palette.grey[300],
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
}));

const LandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [languageAnchor, setLanguageAnchor] = useState(null);

  const handleLanguageClick = (event) => {
    setLanguageAnchor(event.currentTarget);
  };

  const handleLanguageClose = () => {
    setLanguageAnchor(null);
  };

  const handleStartDiagnosis = () => {
    try {
      // Generate a new consultation ID and go directly to chat
      const newConsultationId = 'consultation_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      console.log('Starting new consultation:', newConsultationId);
      
      // Store consultation ID for session management
      localStorage.setItem('consultationId', newConsultationId);
      
      // Navigate to chat interface
      navigate(`/consultation/chat/${newConsultationId}`);
    } catch (error) {
      console.error('Error starting diagnosis:', error);
      alert('Failed to start diagnosis. Please try again.');
    }
  };

  const handleNavigateToHome = () => {
    navigate('/home');
  };

  // Mock data for testimonials
  const testimonials = [
    {
      name: "Sunita Devi",
      location: "Kanpur, Uttar Pradesh",
      rating: 5,
      text: "ArogoAI ने मेरी जिंदगी आसान बना दी है। अब मुझे पहले अस्पताल में इंतजार नहीं करना पड़ता। पर बैठे ही पता चल जाता है कि डॉक्टर से मिलना जरूरी है या नहीं।",
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Ramesh Kumar",
      location: "Patna, Bihar",
      rating: 5,
      text: "बहुत अच्छा ऐप है। हिंदी में बात कर सकते हैं और तुरंत पता चल जाता है कि क्या समस्या हो सकती है। डॉक्टर भी मिल जाते हैं पास में।",
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Lakshmi Reddy",
      location: "Vizag, Andhra Pradesh",
      rating: 5,
      text: "Very helpful app! I can speak in Telugu and it understands everything. My children also use it when they're not feeling well. Great for our family.",
      avatar: "/api/placeholder/50/50"
    }
  ];

  // Mock data for doctors
  const doctors = [
    {
      name: "Dr. Rajesh Malhotra",
      title: "Chief of Orthopaedics, AIIMS Delhi",
      avatar: "/api/placeholder/80/80"
    },
    {
      name: "Dr. Sunita Maheshwari",
      title: "Senior Physician, PGI Chandigarh",
      avatar: "/api/placeholder/80/80"
    },
    {
      name: "Dr. Arun Kumar",
      title: "Digital Health Expert, AIIMS Patna",
      avatar: "/api/placeholder/80/80"
    }
  ];

  return (
    <Box>
      {/* Header/Navigation */}
      <Box sx={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            py: 2,
            px: { xs: 2, sm: 0 }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box sx={{ 
                width: 40, 
                height: 40, 
                borderRadius: 1, 
                backgroundColor: '#26C6DA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 2
              }}>
                <MedicalServices sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold', lineHeight: 1 }}>
                  ArogoAI
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.7rem' }}>
                  Healthcare Simplified
                </Typography>
              </Box>
            </Box>

            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }} onClick={handleNavigateToHome}>
                  Home
                </Typography>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}>
                  Features
                </Typography>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}>
                  How It Works
                </Typography>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}>
                  For Patients
                </Typography>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}>
                  For Doctors
                </Typography>
                <Typography sx={{ 
                  color: 'white', 
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}>
                  Trust & Privacy
                </Typography>
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                startIcon={<Language />}
                onClick={handleLanguageClick}
                size="small"
                sx={{ 
                  color: 'white',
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
              
              <Button
                variant="contained"
                onClick={handleStartDiagnosis}
                size="small"
                sx={{
                  backgroundColor: '#4FC3F7',
                  color: 'white',
                  fontWeight: 'bold',
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  '&:hover': { 
                    backgroundColor: '#29B6F6',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 12px rgba(79, 195, 247, 0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Start Diagnosis
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg" sx={{ 
          px: { xs: 2, sm: 3, md: 4 } // Enhanced mobile padding
        }}>
          <Grid container spacing={4} alignItems="center" sx={{ 
            pt: { xs: 4, sm: 6, md: 8 }, // Responsive top padding
            pb: { xs: 4, sm: 6, md: 0 } // Mobile bottom padding
          }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                mb: { xs: 2, sm: 3 }, // Responsive margin
                px: { xs: 1, sm: 0 } // Extra mobile padding for content
              }}>
                <Chip
                  label="AI-Powered Healthcare"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    color: 'white',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    fontSize: '0.85rem',
                    fontWeight: 500
                  }}
                />
              </Box>
              
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4rem' },
                    lineHeight: 1.1,
                    mb: 1,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  Skip the Queue.
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    color: '#FFD54F',
                    fontWeight: 'bold',
                    fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4rem' },
                    lineHeight: 1.1,
                    mb: 1,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                  }}
                >
                  Smarter Pre-Diagnosis.
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4rem' },
                    lineHeight: 1.1,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  Faster Care.
                </Typography>
              </Box>

              <Typography
                variant="h6"
                sx={{
                  color: 'white',
                  mb: 5,
                  lineHeight: 1.6,
                  maxWidth: 520,
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 400,
                  textShadow: '1px 1px 2px rgba(0,0,0,0.4)'
                }}
              >
                Get instant AI-powered health assessments and connect with nearby doctors in your local language. Reducing waiting times for healthcare in Tier 2 & 3 cities across India.
              </Typography>

              <Box sx={{ 
                display: 'flex', 
                gap: { xs: 2, sm: 3 }, 
                flexWrap: 'wrap', 
                mb: { xs: 4, sm: 6 },
                // Mobile: stack buttons vertically
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'flex-start' }
              }}>
                <AnimatedButton
                  variant="contained"
                  size="large"
                  startIcon={<MedicalServices />}
                  onClick={handleStartDiagnosis}
                  sx={{
                    backgroundColor: 'white',
                    color: '#4FC3F7',
                    fontWeight: 'bold',
                    px: { xs: 3, sm: 4 }, // Responsive padding
                    py: { xs: 2, sm: 1.8 }, // Larger mobile buttons
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    borderRadius: { xs: 3, sm: 2 }, // More rounded on mobile
                    textTransform: 'none',
                    minHeight: { xs: 56, sm: 'auto' }, // Minimum touch target
                    width: { xs: '100%', sm: 'auto' }, // Full width on mobile
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 30px rgba(255,255,255,0.3)'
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
                    borderColor: 'rgba(255,255,255,0.8)',
                    color: 'white',
                    fontWeight: 'bold',
                    px: { xs: 3, sm: 4 }, // Responsive padding
                    py: { xs: 2, sm: 1.8 }, // Larger mobile buttons
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    borderRadius: { xs: 3, sm: 2 }, // More rounded on mobile
                    textTransform: 'none',
                    borderWidth: 2,
                    minHeight: { xs: 56, sm: 'auto' }, // Minimum touch target
                    width: { xs: '100%', sm: 'auto' }, // Full width on mobile
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Watch Demo
                </AnimatedButton>
              </Box>

              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { xs: 2, sm: 4 }, 
                flexWrap: 'wrap' 
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Security sx={{ color: 'white', fontSize: 20 }} />
                  <Typography sx={{ color: 'white', fontSize: '0.95rem', fontWeight: 500 }}>
                    100% Private & Secure
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Translate sx={{ color: 'white', fontSize: 20 }} />
                  <Typography sx={{ color: 'white', fontSize: '0.95rem', fontWeight: 500 }}>
                    10+ Regional Languages
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Schedule sx={{ color: 'white', fontSize: 20 }} />
                  <Typography sx={{ color: 'white', fontSize: '0.95rem', fontWeight: 500 }}>
                    24/7 Available
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center',
                position: 'relative',
                mt: { xs: 4, md: 0 }
              }}>
                <ChatInterface elevation={20}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, pb: 2, borderBottom: '1px solid #f0f0f0' }}>
                    <Avatar sx={{ bgcolor: '#4FC3F7', mr: 2, width: 40, height: 40 }}>
                      <MedicalServices sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" fontWeight="bold" sx={{ fontSize: '1rem' }}>
                        ArogoAI Assistant
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#4CAF50', fontWeight: 500 }}>
                        • Online
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton size="small" sx={{ backgroundColor: '#f5f5f5' }}>
                        <Mic sx={{ fontSize: 18 }} />
                      </IconButton>
                      <Chip label="हि" size="small" sx={{ fontSize: '0.75rem' }} />
                    </Box>
                  </Box>

                  <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Paper sx={{ 
                      p: 2, 
                      backgroundColor: '#f8f9fa', 
                      borderRadius: 2,
                      alignSelf: 'flex-start',
                      maxWidth: '85%'
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4 }}>
                        नमस्ते। मैं आपका स्वास्थ्य सहायक हूँ। आप कैसा महसूस कर रहे हैं?
                      </Typography>
                    </Paper>
                    
                    <Paper sx={{ 
                      p: 2, 
                      backgroundColor: '#4FC3F7', 
                      color: 'white', 
                      borderRadius: 2,
                      alignSelf: 'flex-end',
                      maxWidth: '85%'
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4 }}>
                        I have been having headaches and fever since yesterday
                      </Typography>
                    </Paper>

                    <Paper sx={{ 
                      p: 2, 
                      backgroundColor: '#f8f9fa', 
                      borderRadius: 2,
                      alignSelf: 'flex-start',
                      maxWidth: '85%'
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4 }}>
                        I understand. Let me ask a few more questions to help assess your condition...
                      </Typography>
                    </Paper>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                    <Box
                      sx={{
                        flex: 1,
                        backgroundColor: '#f8f9fa',
                        borderRadius: 25,
                        px: 3,
                        py: 1.5,
                        border: '1px solid #e0e0e0'
                      }}
                    >
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                        Type your symptoms...
                      </Typography>
                    </Box>
                    <IconButton sx={{ 
                      backgroundColor: '#4FC3F7', 
                      color: 'white',
                      '&:hover': { backgroundColor: '#29B6F6' }
                    }}>
                      <Mic sx={{ fontSize: 20 }} />
                    </IconButton>
                    <IconButton sx={{ 
                      backgroundColor: '#4CAF50', 
                      color: 'white',
                      '&:hover': { backgroundColor: '#43A047' }
                    }}>
                      <Send sx={{ fontSize: 20 }} />
                    </IconButton>
                  </Box>
                </ChatInterface>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Download & Stats Section */}
      <StatsSection>
        <Container maxWidth="lg" sx={{ 
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 6, sm: 8, md: 10 } // Enhanced mobile padding
        }}>
          <Typography
            variant="h4"
            align="center"
            sx={{ 
              color: 'white', 
              fontWeight: 'bold', 
              mb: { xs: 2, sm: 3 },
              fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' } // Responsive font sizes
            }}
          >
            Ready to Transform Your Healthcare Experience?
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ 
              color: 'rgba(255,255,255,0.9)', 
              mb: { xs: 4, sm: 6 }, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' }, // Responsive font sizes
              px: { xs: 1, sm: 0 } // Mobile padding
            }}
          >
            Join thousands of users who have already reduced their hospital waiting times by 80% with ArogoAI. Download now and get your first health assessment free.
          </Typography>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: { xs: 2, sm: 2 }, 
            mb: { xs: 4, sm: 6 }, 
            flexWrap: 'wrap',
            flexDirection: { xs: 'column', sm: 'row' }, // Stack on mobile
            alignItems: 'center'
          }}>
            <AnimatedButton
              variant="contained"
              size="large"
              startIcon={<PlayArrow />}
              sx={{
                backgroundColor: '#000',
                color: 'white',
                px: { xs: 3, sm: 4 },
                py: { xs: 2, sm: 1.5 },
                borderRadius: { xs: 3, sm: 2 },
                textTransform: 'none',
                minHeight: { xs: 56, sm: 'auto' },
                width: { xs: '100%', sm: 'auto', md: 200 }, // Full width on mobile
                fontSize: { xs: '0.9rem', sm: '1rem' }
              }}
            >
              Get it on<br />Google Play
            </AnimatedButton>
            <AnimatedButton
              variant="contained"
              size="large"
              startIcon={<Apple />}
              sx={{
                backgroundColor: '#000',
                color: 'white',
                px: { xs: 3, sm: 4 },
                py: { xs: 2, sm: 1.5 },
                borderRadius: { xs: 3, sm: 2 },
                textTransform: 'none',
                minHeight: { xs: 56, sm: 'auto' },
                width: { xs: '100%', sm: 'auto', md: 200 }, // Full width on mobile
                fontSize: { xs: '0.9rem', sm: '1rem' }
              }}
            >
              Download on the<br />App Store
            </AnimatedButton>
            <AnimatedButton
              variant="outlined"
              size="large"
              startIcon={<Language />}
              onClick={handleStartDiagnosis}
              sx={{
                borderColor: 'white',
                color: 'white',
                px: { xs: 3, sm: 4 },
                py: { xs: 2, sm: 1.5 },
                borderRadius: { xs: 3, sm: 2 },
                textTransform: 'none',
                minHeight: { xs: 56, sm: 'auto' },
                width: { xs: '100%', sm: 'auto', md: 200 }, // Full width on mobile
                fontSize: { xs: '0.9rem', sm: '1rem' },
                borderWidth: 2
              }}
            >
              Try on<br />Web Browser
            </AnimatedButton>
          </Box>

          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ color: 'white', fontWeight: 'bold' }}>
                Free
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Pre-diagnosis & Symptom Checking
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ color: 'white', fontWeight: 'bold' }}>
                24/7
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Available Anytime, Anywhere
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ color: 'white', fontWeight: 'bold' }}>
                10+
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Regional Languages Supported
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </StatsSection>

      {/* How It Works Section */}
      <Box sx={{ 
        py: { xs: 6, sm: 8 }, 
        backgroundColor: '#f8f9fa',
        px: { xs: 2, sm: 0 } // Mobile padding
      }}>
        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 3, md: 4 } }}>
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: { xs: 1.5, sm: 2 },
              fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } // Responsive font sizes
            }}
          >
            How ArogoAI Works
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: { xs: 6, sm: 8 }, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' }, // Responsive font sizes
              px: { xs: 2, sm: 0 } // Mobile padding
            }}
          >
            Get healthcare assistance in just 4 simple steps. Our AI-powered platform makes healthcare accessible and efficient for everyone.
          </Typography>

          <Grid container spacing={{ xs: 3, sm: 4 }} justifyContent="center">
            {[
              {
                step: 1,
                title: "Start Conversation",
                description: "Open the app and start talking to our AI assistant in your preferred language - Hindi, English, or any regional language.",
                icon: <MedicalServices />,
                color: "#2196F3",
                demo: "नहीं फिर दर्द और बुखार है"
              },
              {
                step: 2,
                title: "AI Analysis",
                description: "Our advanced AI asks relevant follow-up questions and analyzes your symptoms using medical knowledge databases.",
                icon: <Assignment />,
                color: "#4CAF50",
                demo: "Analyzing symptoms..."
              },
              {
                step: 3,
                title: "Get Report",
                description: "Receive a comprehensive pre-diagnosis report with possible conditions, severity assessment, and recommended next steps.",
                icon: <Assignment />,
                color: "#9C27B0",
                demo: "Report ready: Viral fever likely"
              },
              {
                step: 4,
                title: "Book Appointment",
                description: "Find nearby qualified doctors, check their availability, and book appointments instantly without waiting in queues.",
                icon: <EventAvailable />,
                color: "#FF9800",
                demo: "3 doctors available nearby"
              }
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <ProcessStep>
                  <IconWrapper bgcolor={item.color} sx={{ mx: 'auto', mb: 2 }}>
                    <Typography
                      variant="h6"
                      sx={{ color: 'white', fontWeight: 'bold' }}
                    >
                      {item.step}
                    </Typography>
                  </IconWrapper>
                  <Box
                    sx={{
                      width: { xs: 70, sm: 80 },
                      height: { xs: 50, sm: 60 }, // More rectangular on mobile
                      borderRadius: { xs: 3, sm: 4 }, // Less rounded on mobile
                      backgroundColor: `${item.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {React.cloneElement(item.icon, { 
                      sx: { fontSize: 40, color: item.color } 
                    })}
                  </Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    {item.description}
                  </Typography>
                  <Chip
                    label={item.demo}
                    size="small"
                    sx={{
                      backgroundColor: `${item.color}10`,
                      color: item.color,
                      fontSize: '0.75rem'
                    }}
                  />
                </ProcessStep>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ 
        py: { xs: 6, sm: 8 },
        px: { xs: 2, sm: 0 } // Mobile padding
      }}>
        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 3, md: 4 } }}>
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: { xs: 1.5, sm: 2 },
              fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } // Responsive font sizes
            }}
          >
            Powerful Features for Better Healthcare
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: { xs: 6, sm: 8 }, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' }, // Responsive font sizes
              px: { xs: 2, sm: 0 } // Mobile padding
            }}
          >
            ArogoAI combines cutting-edge AI technology with deep understanding of Indian healthcare needs to deliver exceptional patient experiences.
          </Typography>

          <Grid container spacing={{ xs: 3, sm: 4 }} sx={{ mb: { xs: 6, sm: 8 } }}>
            {[
              {
                title: "AI Symptom Checker",
                description: "Advanced AI analyzes your symptoms in real-time, providing accurate preliminary assessments in your local language.",
                icon: <MedicalServices />,
                color: "#2196F3",
                features: ["Multi-language support", "Voice recognition", "Instant results"]
              },
              {
                title: "Smart Pre-Diagnosis Reports",
                description: "Comprehensive reports with patient-friendly summaries and detailed medical information for healthcare providers.",
                icon: <Assignment />,
                color: "#4CAF50",
                features: ["Easy-to-understand format", "Shareable with doctors", "Treatment recommendations"]
              },
              {
                title: "Nearby Doctor Finder",
                description: "Find qualified doctors near you with real-time availability, ratings, and instant booking capabilities.",
                icon: <LocationOn />,
                color: "#9C27B0",
                features: ["GPS-based search", "Real-time availability", "One-tap booking"]
              },
              {
                title: "Instant Booking",
                description: "Book appointments instantly without long waits or complex procedures. Get confirmed slots in seconds.",
                icon: <EventAvailable />,
                color: "#FF9800",
                features: ["No waiting in queues", "Instant confirmation", "Reminder notifications"]
              }
            ].map((feature, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <FeatureCard>
                  <CardContent sx={{ p: 3 }}>
                    <IconWrapper bgcolor={`${feature.color}20`} className="feature-icon">
                      {React.cloneElement(feature.icon, { 
                        sx: { fontSize: 30, color: feature.color } 
                      })}
                    </IconWrapper>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                      {feature.description}
                    </Typography>
                    {feature.features.map((feat, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: feature.color,
                            mr: 1
                          }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {feat}
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </FeatureCard>
              </Grid>
            ))}
          </Grid>

          {/* Additional Features Row */}
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, backgroundColor: '#E3F2FD', border: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Chip label="AE" sx={{ mr: 2, backgroundColor: '#2196F3', color: 'white' }} />
                  <Typography variant="h6" fontWeight="bold">
                    Regional Language Support
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Communicate in Hindi, Bengali, Tamil, Telugu, Marathi, and 8+ other regional languages with automatic detection.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {['हिंदी', 'বাংলা', 'தமிழ்', 'తెలుగు'].map((lang, idx) => (
                    <Chip key={idx} label={lang} size="small" />
                  ))}
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, backgroundColor: '#E8F5E8', border: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Mic sx={{ mr: 2, color: '#4CAF50' }} />
                  <Typography variant="h6" fontWeight="bold">
                    Voice-First Interface
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Designed for users who prefer speaking over typing. Advanced voice recognition works even with regional accents.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Accent recognition" size="small" variant="outlined" />
                  <Chip label="Offline capable" size="small" variant="outlined" />
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, backgroundColor: '#FFF3E0', border: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ width: 24, height: 24, mr: 2 }}>
                    <svg viewBox="0 0 24 24" fill="#FF9800">
                      <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.07 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                    </svg>
                  </Box>
                  <Typography variant="h6" fontWeight="bold">
                    Works on Slow Networks
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Optimized for 2G/3G networks common in Tier 2 & 3 cities. Core features work even offline.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Low bandwidth" size="small" variant="outlined" color="error" />
                  <Chip label="Offline mode" size="small" variant="outlined" color="error" />
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Interactive Demo Section */}
      <Box sx={{ py: 8, backgroundColor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ fontWeight: 'bold', mb: 2 }}
          >
            Try Interactive Demo
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6 }}
          >
            Experience how ArogoAI works with a live demo
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Card sx={{ maxWidth: 500, p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#26C6DA', mr: 2 }}>
                  <MedicalServices />
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    ArogoAI Demo
                  </Typography>
                  <Typography variant="caption" color="green">
                    Interactive Mode
                  </Typography>
                </Box>
                <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                  <Chip label="हिंदी" size="small" />
                  <Chip label="English" size="small" variant="outlined" />
                </Box>
              </Box>
              
              <Paper sx={{ p: 2, backgroundColor: '#f5f5f5', mb: 2 }}>
                <Typography variant="body2">
                  Hello! I'm your AI health assistant. How can I help you today?
                </Typography>
              </Paper>
            </Card>
          </Box>
        </Container>
      </Box>

      {/* Mobile App Showcase */}
      <Box sx={{ 
        py: { xs: 6, sm: 8 },
        px: { xs: 2, sm: 0 } // Mobile padding
      }}>
        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 3, md: 4 } }}>
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: { xs: 1.5, sm: 2 },
              fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } // Responsive font sizes
            }}
          >
            Experience ArogoAI on Mobile
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: { xs: 6, sm: 8 },
              fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' }, // Responsive font sizes
              px: { xs: 2, sm: 0 } // Mobile padding
            }}
          >
            Our mobile app is designed specifically for users in Tier 2 & 3 cities, with voice-first interaction and offline capabilities.
          </Typography>

          <Grid container spacing={{ xs: 2, sm: 2 }} justifyContent="center" alignItems="center">
            {/* Phone mockups */}
            <Grid item xs={12}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: { xs: 2, sm: 3 }, 
                flexWrap: 'wrap',
                // Mobile: show fewer phones per row
                '& > *': {
                  flexBasis: { xs: 'calc(50% - 8px)', sm: 'calc(33.33% - 16px)', md: 'auto' }
                }
              }}>
                {[
                  {
                    title: "ArogoAI",
                    subtitle: "Skip the Queue. Smarter Pre-Diagnosis. Faster Care.",
                    color: "#4FC3F7"
                  },
                  {
                    title: "Find Nearby Doctors", 
                    subtitle: "Allow location access to find the best doctors near you",
                    color: "#26C6DA"
                  },
                  {
                    title: "ArogoAI Assistant",
                    subtitle: "हिंदी में बात करें",
                    color: "#4FC3F7",
                    content: "नमस्ते। आज आप कैसा महसूस कर रहे हैं?"
                  },
                  {
                    title: "Pre-Diagnosis Report",
                    subtitle: "Possible Conditions",
                    color: "#FF9800",
                    conditions: ["Viral Fever - High Match", "Common Cold - Medium"]
                  },
                  {
                    title: "Nearby Doctors",
                    subtitle: "Search doctors...",
                    color: "#4CAF50",
                    doctors: [
                      { name: "Dr. Priya Sharma", specialty: "General Physician", rating: 4.8, distance: "2.3 km" },
                      { name: "Dr. Rajesh Kumar", specialty: "Internal Medicine", rating: 4.5, distance: "3.1 km" }
                    ]
                  }
                ].map((phone, index) => (
                  <Box key={index} sx={{ 
                    width: { xs: 140, sm: 180, md: 200 }, // Smaller on mobile
                    height: { xs: 280, sm: 360, md: 400 }, // Proportionally smaller
                    position: 'relative',
                    mx: { xs: 0.5, sm: 1 } // Less margin on mobile
                  }}>
                    <PhoneMockup sx={{ 
                      width: '100%', 
                      height: '100%',
                      background: 'linear-gradient(145deg, #333, #000)',
                      borderRadius: { xs: 4, sm: 6 }, // Less rounded on mobile
                      p: { xs: 0.6, sm: 0.8 }, // Less padding on mobile
                      border: { xs: '4px solid #2a2a2a', sm: '6px solid #2a2a2a' } // Thinner border on mobile
                    }}>
                      <PhoneScreen sx={{ 
                        background: index === 2 ? '#4FC3F7' : 'white',
                        borderRadius: { xs: 3, sm: 4 }, // Less rounded on mobile
                        overflow: 'hidden',
                        position: 'relative'
                      }}>
                        {/* Status bar */}
                        <Box sx={{ 
                          height: 24, 
                          backgroundColor: index === 2 ? 'rgba(255,255,255,0.1)' : '#f5f5f5',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center'
                        }}>
                          <Box sx={{ 
                            width: 60, 
                            height: 4, 
                            backgroundColor: index === 2 ? 'rgba(255,255,255,0.3)' : '#ddd',
                            borderRadius: 2
                          }} />
                        </Box>

                        <Box sx={{ p: 2, height: 'calc(100% - 24px)', display: 'flex', flexDirection: 'column' }}>
                          {index === 0 && (
                            <Box sx={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                              <Box sx={{ 
                                width: 80, 
                                height: 80, 
                                backgroundColor: phone.color,
                                borderRadius: 3,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mx: 'auto',
                                mb: 3
                              }}>
                                <MedicalServices sx={{ color: 'white', fontSize: 40 }} />
                              </Box>
                              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1, fontSize: '1.1rem' }}>
                                {phone.title}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', lineHeight: 1.3 }}>
                                {phone.subtitle}
                              </Typography>
                              <Box sx={{ mt: 'auto', mb: 2 }}>
                                <Box sx={{ 
                                  width: 40, 
                                  height: 40, 
                                  borderRadius: '50%',
                                  backgroundColor: phone.color,
                                  mx: 'auto',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}>
                                  <Box sx={{ 
                                    width: 8, 
                                    height: 8, 
                                    borderRadius: '50%',
                                    backgroundColor: 'white'
                                  }} />
                                </Box>
                              </Box>
                            </Box>
                          )}

                          {index === 1 && (
                            <Box sx={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                              <Box sx={{ 
                                width: { xs: 100, sm: 120 }, 
                                height: { xs: 60, sm: 80 }, // More rectangular on mobile
                                backgroundColor: '#E3F2FD',
                                borderRadius: { xs: 3, sm: 4 }, // Less rounded on mobile
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mx: 'auto',
                                mb: 3,
                                position: 'relative'
                              }}>
                                <LocationOn sx={{ color: phone.color, fontSize: { xs: 28, sm: 32 } }} />
                                <Box sx={{ 
                                  position: 'absolute',
                                  width: { xs: 80, sm: 100 },
                                  height: { xs: 40, sm: 60 }, // More rectangular on mobile
                                  border: '2px solid #4FC3F7',
                                  borderRadius: { xs: 2, sm: 3 }, // Less rounded on mobile
                                  animation: 'pulse 2s infinite'
                                }} />
                              </Box>
                              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                                {phone.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                {phone.subtitle}
                              </Typography>
                              <Button variant="contained" sx={{ 
                                backgroundColor: phone.color,
                                borderRadius: { xs: 3, sm: 25 }, // Less rounded on mobile
                                textTransform: 'none',
                                px: { xs: 2, sm: 3 }, // Responsive padding
                                py: { xs: 1, sm: 1.5 }, // Responsive padding
                                fontSize: { xs: '0.8rem', sm: '0.875rem' } // Smaller font on mobile
                              }}>
                                Allow Location Access
                              </Button>
                              <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                                Skip for now
                              </Typography>
                            </Box>
                          )}

                          {index === 2 && (
                            <Box sx={{ color: 'white', height: '100%' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, backgroundColor: 'rgba(255,255,255,0.1)', p: 1.5, borderRadius: 2 }}>
                                <Avatar sx={{ bgcolor: 'white', color: phone.color, mr: 1.5, width: 32, height: 32 }}>
                                  <MedicalServices sx={{ fontSize: 20 }} />
                                </Avatar>
                                <Box>
                                  <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: '0.85rem' }}>
                                    {phone.title}
                                  </Typography>
                                  <Typography variant="caption">
                                    {phone.subtitle}
                                  </Typography>
                                </Box>
                              </Box>
                              <Box sx={{ backgroundColor: 'rgba(255,255,255,0.15)', p: 1.5, borderRadius: 2, mb: 2 }}>
                                <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                                  {phone.content}
                                </Typography>
                              </Box>
                              <Box sx={{ 
                                mt: 'auto',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                borderRadius: 25,
                                p: 1,
                                display: 'flex',
                                alignItems: 'center'
                              }}>
                                <Typography variant="caption" sx={{ flex: 1, pl: 1 }}>
                                  अपने लक्षण बताएं...
                                </Typography>
                                <IconButton size="small" sx={{ color: 'white' }}>
                                  <Mic sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Box>
                            </Box>
                          )}

                          {index === 3 && (
                            <Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <IconButton sx={{ mr: 1 }}>
                                  <Box>←</Box>
                                </IconButton>
                                <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1rem' }}>
                                  {phone.title}
                                </Typography>
                                <IconButton sx={{ ml: 'auto' }}>
                                  <Box>⋯</Box>
                                </IconButton>
                              </Box>
                              
                              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2, fontSize: '0.9rem' }}>
                                {phone.subtitle}
                              </Typography>
                              
                              {phone.conditions?.map((condition, idx) => (
                                <Box key={idx} sx={{ 
                                  display: 'flex', 
                                  alignItems: 'center',
                                  backgroundColor: '#FFF3E0',
                                  p: 1.5,
                                  borderRadius: 2,
                                  mb: 1
                                }}>
                                  <Box sx={{ 
                                    width: 8,
                                    height: 8,
                                    backgroundColor: idx === 0 ? '#F44336' : '#FF9800',
                                    borderRadius: '50%',
                                    mr: 1
                                  }} />
                                  <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                                    {condition}
                                  </Typography>
                                </Box>
                              ))}
                              
                              <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 2, mb: 1, fontSize: '0.85rem' }}>
                                Recommended Actions
                              </Typography>
                              <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>
                                • Rest and stay hydrated{'\n'}
                                • Monitor temperature{'\n'}
                                • Consult a doctor if symptoms worsen
                              </Typography>
                              
                              <Button variant="contained" fullWidth sx={{ 
                                mt: 2,
                                backgroundColor: '#4FC3F7',
                                textTransform: 'none',
                                fontSize: '0.8rem'
                              }}>
                                Find Nearby Doctors
                              </Button>
                            </Box>
                          )}

                          {index === 4 && (
                            <Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <IconButton sx={{ mr: 1 }}>
                                  <Box>←</Box>
                                </IconButton>
                                <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1rem' }}>
                                  {phone.title}
                                </Typography>
                                <IconButton sx={{ ml: 'auto' }}>
                                  <Box>⋯</Box>
                                </IconButton>
                              </Box>
                              
                              <Box sx={{ 
                                backgroundColor: '#f5f5f5',
                                borderRadius: 25,
                                p: 1,
                                mb: 2,
                                display: 'flex',
                                alignItems: 'center'
                              }}>
                                <Typography variant="caption" sx={{ flex: 1, pl: 1, color: 'text.secondary' }}>
                                  {phone.subtitle}
                                </Typography>
                                <IconButton size="small">
                                  <Box>🔍</Box>
                                </IconButton>
                              </Box>
                              
                              {phone.doctors?.map((doctor, idx) => (
                                <Box key={idx} sx={{ 
                                  display: 'flex', 
                                  alignItems: 'center',
                                  p: 1.5,
                                  borderRadius: 2,
                                  mb: 1,
                                  border: '1px solid #e0e0e0'
                                }}>
                                  <Avatar sx={{ mr: 1.5, width: 32, height: 32 }}>
                                    {doctor.name.split(' ')[1]?.[0]}
                                  </Avatar>
                                  <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: '0.8rem' }}>
                                      {doctor.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                                      {doctor.specialty}
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        {[...Array(5)].map((_, i) => (
                                          <Star key={i} sx={{ 
                                            fontSize: 10, 
                                            color: i < Math.floor(doctor.rating) ? '#FFD700' : '#e0e0e0' 
                                          }} />
                                        ))}
                                        <Typography variant="caption" sx={{ ml: 0.5, fontSize: '0.65rem' }}>
                                          {doctor.rating} ({doctor.distance})
                                        </Typography>
                                      </Box>
                                    </Box>
                                    <Typography variant="caption" color="green" sx={{ fontSize: '0.65rem' }}>
                                      Available now
                                    </Typography>
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          )}
                        </Box>
                      </PhoneScreen>
                    </PhoneMockup>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Patient Section with Testimonials */}
      <Box sx={{ py: 8, backgroundColor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip
                label="For Patients"
                sx={{ mb: 3, backgroundColor: '#E3F2FD', color: '#1976D2' }}
              />
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Healthcare Made Simple for Everyone
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                ArogoAI is designed specifically for patients in Tier 2 & 3 cities who need quick, reliable healthcare guidance without the complexity.
              </Typography>

              <Grid container spacing={3}>
                {[
                  {
                    icon: <Schedule />,
                    title: "Save Hours of Waiting",
                    description: "No more long queues at hospitals. Get instant health assessments and skip directly to confirmed appointments.",
                    color: "#2196F3"
                  },
                  {
                    icon: <Translate />,
                    title: "Speak Your Language",
                    description: "Communicate comfortably in Hindi, Bengali, Tamil, Telugu, or any regional language you prefer.",
                    color: "#4CAF50"
                  },
                  {
                    icon: <Security />,
                    title: "100% Private & Secure",
                    description: "Your health information is encrypted and never shared. Complete privacy guaranteed with every interaction.",
                    color: "#9C27B0"
                  },
                  {
                    icon: <Box>₹</Box>,
                    title: "Affordable Healthcare",
                    description: "Free pre-diagnosis and symptom checking. Pay only when you book actual doctor appointments.",
                    color: "#FF9800"
                  }
                ].map((feature, index) => (
                  <Grid item xs={12} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <IconWrapper bgcolor={`${feature.color}20`} sx={{ width: 50, height: 50 }}>
                        {React.cloneElement(feature.icon, { 
                          sx: { fontSize: 24, color: feature.color } 
                        })}
                      </IconWrapper>
                      <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {feature.title}
                        </Typography>
                        <Typography color="text.secondary">
                          {feature.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {testimonials.map((testimonial, index) => (
                  <Card key={index} sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar src={testimonial.avatar} sx={{ mr: 2 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {testimonial.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {testimonial.location}
                        </Typography>
                      </Box>
                      <Rating value={testimonial.rating} readOnly size="small" />
                    </Box>
                    <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                      "{testimonial.text}"
                    </Typography>
                  </Card>
                ))}

                {/* Trusted by Thousands Card */}
                <Card sx={{ 
                  p: 4, 
                  background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
                  color: 'white'
                }}>
                  <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
                    Trusted by Thousands
                  </Typography>
                  <Grid container spacing={2} textAlign="center">
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold">50K+</Typography>
                      <Typography variant="caption">Happy Patients</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold">2.5L+</Typography>
                      <Typography variant="caption">Consultations</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold">95%</Typography>
                      <Typography variant="caption">Accuracy Rate</Typography>
                    </Grid>
                  </Grid>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Trust & Security Section */}
      <Box sx={{ py: 8, backgroundColor: '#E8F5E8' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
            <Security sx={{ color: '#1976D2', mr: 1 }} />
            <Typography variant="h6" color="#1976D2">
              Trust & Security
            </Typography>
          </Box>
          
          <Typography
            variant="h3"
            align="center"
            sx={{ fontWeight: 'bold', mb: 2 }}
          >
            Your Health Data is Safe with Us
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            We understand the sensitivity of health information. ArogoAI is built with enterprise-grade security and follows all Indian healthcare data protection regulations.
          </Typography>

          <Grid container spacing={4} sx={{ mb: 6 }}>
            {[
              {
                title: "End-to-End Encryption",
                description: "All your conversations and health data are encrypted using military-grade AES-256 encryption. Even we cannot access your personal information.",
                features: ["256-bit encryption", "Zero-knowledge architecture", "Secure data transmission"],
                icon: <Security />,
                color: "#2196F3"
              },
              {
                title: "Regulatory Compliance",
                description: "Fully compliant with Indian healthcare regulations, DPDP Act 2023, and international standards like HIPAA and GDPR.",
                features: ["DPDP Act 2023 compliant", "HIPAA standards", "ISO 27001 certified"],
                icon: <Assignment />,
                color: "#4CAF50"
              },
              {
                title: "Data Ownership",
                description: "You own your health data completely. Delete your account anytime and all your data is permanently removed from our systems.",
                features: ["Complete data control", "Right to deletion", "Data portability"],
                icon: <Box>👤</Box>,
                color: "#9C27B0"
              }
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ p: 3, height: '100%' }}>
                  <IconWrapper bgcolor={`${item.color}20`}>
                    {React.cloneElement(item.icon, { 
                      sx: { fontSize: 30, color: item.color } 
                    })}
                  </IconWrapper>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    {item.description}
                  </Typography>
                  {item.features.map((feature, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: item.color,
                          mr: 1
                        }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Certifications */}
          <Card sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
              Trusted Partnerships & Certifications
            </Typography>
            <Grid container spacing={4} justifyContent="center" alignItems="center">
              {[
                { name: "AIIMS Partnership", desc: "Clinical validation with AIIMS New Delhi", icon: "🏥" },
                { name: "ISO 27001", desc: "Information security management certified", icon: "🔒" },
                { name: "SOC 2 Type II", desc: "Security and availability audited", icon: "🛡️" },
                { name: "MeitY Recognized", desc: "Ministry of Electronics & IT approved", icon: "🏛️" }
              ].map((cert, index) => (
                <Grid item xs={6} md={3} key={index} textAlign="center">
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 2,
                      backgroundColor: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      fontSize: '2rem'
                    }}
                  >
                    {cert.icon}
                  </Box>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {cert.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {cert.desc}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Card>
        </Container>
      </Box>

      {/* Medical Advisory Board */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ fontWeight: 'bold', mb: 8 }}
          >
            Medical Advisory Board
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {doctors.map((doctor, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    src={doctor.avatar}
                    sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
                  />
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {doctor.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {doctor.title}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ 
        py: { xs: 4, sm: 6 }, 
        backgroundColor: '#1a1a1a', 
        color: 'white',
        px: { xs: 2, sm: 0 } // Mobile padding
      }}>
        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 3, md: 4 } }}>
          <Grid container spacing={{ xs: 3, sm: 4 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <IconWrapper bgcolor="#26C6DA" sx={{ width: 40, height: 40, mr: 2 }}>
                  <MedicalServices sx={{ color: 'white', fontSize: 24 }} />
                </IconWrapper>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    ArogoAI
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Healthcare Simplified
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3 }}>
                Making quality healthcare accessible to everyone in Tier 2 & 3 cities of India through AI-powered pre-diagnosis and smart doctor recommendations.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {[Facebook, Twitter, Instagram, LinkedIn, YouTube].map((Icon, index) => (
                  <IconButton key={index} sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    <Icon />
                  </IconButton>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Links
              </Typography>
              {['Home', 'Features', 'How It Works', 'For Patients', 'For Doctors', 'Privacy & Security'].map((link, index) => (
                <Typography
                  key={index}
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 1, cursor: 'pointer' }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Support
              </Typography>
              {['Help Center', 'Contact Us', 'FAQ', 'Medical Disclaimer', 'Terms of Service', 'Privacy Policy'].map((link, index) => (
                <Typography
                  key={index}
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 1, cursor: 'pointer' }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Contact
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Email sx={{ mr: 2, color: 'rgba(255,255,255,0.7)' }} />
                <Box>
                  <Typography variant="body2" fontWeight="bold">Email</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    support@arogoai.com
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Phone sx={{ mr: 2, color: 'rgba(255,255,255,0.7)' }} />
                <Box>
                  <Typography variant="body2" fontWeight="bold">Phone</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    +91 1800-123-4567
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <LocationCity sx={{ mr: 2, color: 'rgba(255,255,255,0.7)' }} />
                <Box>
                  <Typography variant="body2" fontWeight="bold">Address</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Bangalore, Karnataka<br />India
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;