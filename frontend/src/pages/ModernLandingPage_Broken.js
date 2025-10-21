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
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.3)',
    zIndex: 1,
  },
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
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

const PhoneMockup = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(145deg, #2a2a2a, #1a1a1a)',
  borderRadius: '25px',
  padding: '8px',
  boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '12px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '40px',
    height: '4px',
    backgroundColor: '#333',
    borderRadius: '2px',
  },
}));

const PhoneScreen = styled(Box)(({ theme }) => ({
  background: '#fff',
  borderRadius: '18px',
  minHeight: '300px',
  overflow: 'hidden',
  position: 'relative',
}));

const StatsSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  color: 'white',
  padding: theme.spacing(8, 0),
}));

const TestimonialCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '16px',
  padding: theme.spacing(3),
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
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  px: 3,
                }}
              >
                Start Free Diagnosis
              </AnimatedButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <HeroSection>

        <Container maxWidth="lg" sx={{
          position: 'relative',
          zIndex: 2,
          pt: { xs: 14, md: 10 },
          pb: { xs: 6, md: 10 },
        }}>
          <Grid container spacing={0} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ mb: { xs: 3, md: 4 } }}>
                <Chip
                  label="AI-Powered Healthcare"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.18)',
                    color: '#fff',
                    fontWeight: 500,
                    fontSize: { xs: '0.85rem', md: '1rem' },
                    px: 2,
                    py: 0.5,
                    mb: 2,
                    letterSpacing: 1.2,
                    borderRadius: 2,
                    border: '1px solid rgba(255,255,255,0.25)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}
                />
              </Box>
              <Box>
                <Typography
                  variant="h1"
                  sx={{
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: { xs: '2.2rem', sm: '3.2rem', md: '4.2rem', lg: '4.8rem' },
                    lineHeight: 1.08,
                    mb: 0.5,
                    letterSpacing: '-0.03em',
                    textShadow: '0 2px 8px rgba(0,0,0,0.10)'
                  }}
                >
                  Skip the Queue. <span style={{ color: '#FFD54F' }}>Smarter Pre-Diagnosis.</span>
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.1rem', lg: '2.3rem' },
                    lineHeight: 1.18,
                    mb: 2,
                    letterSpacing: '-0.01em',
                    textShadow: '0 2px 8px rgba(0,0,0,0.10)'
                  }}
                >
                  Faster Care. For Everyone, Everywhere.
                </Typography>
              </Box>
              <Typography
                variant="h6"
                sx={{
                  color: 'rgba(255,255,255,0.92)',
                  mb: 4,
                  lineHeight: 1.6,
                  maxWidth: 540,
                  fontSize: { xs: '1.08rem', md: '1.18rem' },
                  fontWeight: 400,
                  textShadow: '0 1px 2px rgba(0,0,0,0.10)'
                }}
              >
                Get instant AI-powered health assessments and connect with nearby doctors in your local language. Reducing waiting times for healthcare in Tier 2 & 3 cities across India.
              </Typography>
              <Box sx={{
                display: 'flex',
                gap: 2,
                mb: 4,
                flexDirection: { xs: 'column', sm: 'row' },
                width: { xs: '100%', sm: 'auto' },
              }}>
                <AnimatedButton
                  variant="contained"
                  size="large"
                  startIcon={<MedicalServices />}
                  onClick={handleStartDiagnosis}
                  sx={{
                    background: 'linear-gradient(90deg, #FFD54F 0%, #FFB300 100%)',
                    color: '#333',
                    fontWeight: 700,
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    textTransform: 'none',
                    minHeight: 56,
                    boxShadow: '0 4px 16px rgba(255,213,79,0.18)',
                    '&:hover': {
                      background: 'linear-gradient(90deg, #FFB300 0%, #FFD54F 100%)',
                      boxShadow: '0 8px 30px rgba(255,213,79,0.25)'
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
                    borderColor: 'rgba(255,255,255,0.85)',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    textTransform: 'none',
                    borderWidth: 2,
                    minHeight: 56,
                    '&:hover': {
                      borderColor: '#FFD54F',
                      backgroundColor: 'rgba(255,255,255,0.10)',
                    }
                  }}
                >
                  Watch Demo
                </AnimatedButton>
              </Box>
              {/* Trust indicators */}
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center', mt: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Shield sx={{ color: '#FFD54F', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.92)' }}>
                    100% Private & Secure
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Language sx={{ color: '#FFD54F', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.92)' }}>
                    10+ Regional Languages
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTime sx={{ color: '#FFD54F', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.92)' }}>
                    24/7 Available
                  </Typography>
                </Box>
              </Box>
            </Grid>
            {/* Hero Illustration or Chat Demo */}
            <Grid item xs={12} md={5} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: { xs: 6, md: 0 } }}>
              <Box sx={{ width: { xs: '90%', sm: 350, md: 400, lg: 440 }, maxWidth: 480 }}>
                {/* Replace below with a hero illustration or phone mockup as per design */}
                <ChatInterface sx={{
                  maxWidth: '100%',
                  mx: 'auto',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
                  borderRadius: 5,
                  p: 0,
                  overflow: 'hidden',
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', p: 2, pb: 1 }}>
                    <Avatar sx={{ bgcolor: '#FFD54F', color: '#333', mr: 2 }}>
                      <MedicalServices />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold" color="#333">
                        ArogoAI Assistant
                      </Typography>
                      <Typography variant="caption" color="#4CAF50">
                        Online
                      </Typography>
                    </Box>
                    <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                      <Chip label="हिंदी" size="small" sx={{ bgcolor: '#FFD54F', color: '#333', fontWeight: 600 }} />
                      <Chip label="English" size="small" variant="outlined" sx={{ borderColor: '#FFD54F', color: '#FFD54F', fontWeight: 600 }} />
                    </Box>
                  </Box>
                  <Divider sx={{ mb: 1 }} />
                  <Box sx={{ maxHeight: 180, overflowY: 'auto', mb: 1, px: 2 }}>
                    {chatMessages.map((msg, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                          mb: 1
                        }}
                      >
                        <Paper
                          sx={{
                            p: 1.2,
                            maxWidth: '80%',
                            backgroundColor: msg.type === 'user' ? '#FFD54F' : '#f5f5f5',
                            color: msg.type === 'user' ? '#333' : '#333',
                            borderRadius: 2,
                            fontWeight: msg.type === 'user' ? 600 : 400,
                          }}
                        >
                          <Typography variant="body2">{msg.message}</Typography>
                        </Paper>
                      </Box>
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 2, pt: 0 }}>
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
                          borderRadius: 3
                        }
                      }}
                    />
                    <IconButton
                      sx={{
                        backgroundColor: '#FFD54F',
                        color: '#333',
                        '&:hover': { backgroundColor: '#FFB300' }
                      }}
                    >
                      <Mic />
                    </IconButton>
                    <IconButton
                      sx={{
                        backgroundColor: '#FFD54F',
                        color: '#333',
                        '&:hover': { backgroundColor: '#FFB300' }
                      }}
                      onClick={handleSendMessage}
                    >
                      <Send />
                    </IconButton>
                  </Box>
                </ChatInterface>
              </Box>
            </Grid>
          </Grid>

              {/* Trust indicators */}
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Shield sx={{ color: '#4CAF50', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    100% Private & Secure
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Language sx={{ color: '#4CAF50', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    10+ Regional Languages
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTime sx={{ color: '#4CAF50', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    24/7 Available
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Chat Interface Demo */}
            <Grid item xs={12} lg={6}>
              <ChatInterface sx={{ 
                maxWidth: 500, 
                mx: 'auto',
                mt: { xs: 4, lg: 0 }
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#667eea', mr: 2 }}>
                    <MedicalServices />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      ArogoAI Assistant
                    </Typography>
                    <Typography variant="caption" color="green">
                      Online
                    </Typography>
                  </Box>
                  <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                    <Chip label="हिंदी" size="small" />
                    <Chip label="English" size="small" variant="outlined" />
                  </Box>
                </Box>
                
                <Divider sx={{ mb: 2 }} />
                
                <Box sx={{ maxHeight: 200, overflowY: 'auto', mb: 2 }}>
                  {chatMessages.map((msg, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                        mb: 1
                      }}
                    >
                      <Paper
                        sx={{
                          p: 1.5,
                          maxWidth: '80%',
                          backgroundColor: msg.type === 'user' ? '#667eea' : '#f5f5f5',
                          color: msg.type === 'user' ? 'white' : 'black',
                          borderRadius: 2
                        }}
                      >
                        <Typography variant="body2">{msg.message}</Typography>
                      </Paper>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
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
                        borderRadius: 3
                      }
                    }}
                  />
                  <IconButton 
                    sx={{ 
                      backgroundColor: '#667eea', 
                      color: 'white',
                      '&:hover': { backgroundColor: '#5a67d8' }
                    }}
                  >
                    <Mic />
                  </IconButton>
                  <IconButton 
                    onClick={handleSendMessage}
                    sx={{ 
                      backgroundColor: '#4CAF50', 
                      color: 'white',
                      '&:hover': { backgroundColor: '#43A047' }
                    }}
                  >
                    <Send />
                  </IconButton>
                </Box>
              </ChatInterface>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>
                        height: 20, 
                        backgroundColor: phone.screen === 'chat' ? 'rgba(255,255,255,0.1)' : '#f5f5f5',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <Box sx={{ 
                          width: 40, 
                          height: 3, 
                          backgroundColor: phone.screen === 'chat' ? 'rgba(255,255,255,0.3)' : '#ddd',
                          borderRadius: 2
                        }} />
                      </Box>

                      <Box sx={{ p: 1.5, height: 'calc(100% - 20px)', background: phone.screen === 'chat' ? phone.color : 'white' }}>
                        {phone.screen === 'home' && (
                          <Box sx={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Avatar sx={{ 
                              width: 50, 
                              height: 50, 
                              backgroundColor: phone.color,
                              mx: 'auto',
                              mb: 2
                            }}>
                              <MedicalServices sx={{ fontSize: 30 }} />
                            </Avatar>
                            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
                              {phone.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', lineHeight: 1.2 }}>
                              {phone.subtitle}
                            </Typography>
                          </Box>
                        )}

                        {phone.screen === 'location' && (
                          <Box sx={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Box sx={{ 
                              width: 60, 
                              height: 40, 
                              backgroundColor: '#E3F2FD',
                              borderRadius: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ mb: 2, fontSize: '0.65rem' }}>
                              {phone.subtitle}
                            </Typography>
                            <Box sx={{ mb: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                                <Box sx={{ width: 4, height: 4, backgroundColor: '#4CAF50', borderRadius: '50%', mr: 0.5 }} />
                                <Typography variant="caption" sx={{ fontSize: '0.6rem' }}>Viral Fever - High Match</Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Box sx={{ width: 4, height: 4, backgroundColor: '#FF9800', borderRadius: '50%', mr: 0.5 }} />
                                <Typography variant="caption" sx={{ fontSize: '0.6rem' }}>Common Cold - Medium</Typography>
                              </Box>
                            </Box>
                          </Box>
                        )}

                        {phone.screen === 'doctors' && (
                          <Box sx={{ height: '100%' }}>
                            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.75rem' }}>
                              {phone.title}
                            </Typography>
                            <TextField 
                              placeholder="Search doctors..."
                              size="small"
                              fullWidth
                              sx={{ mb: 1, '& .MuiInputBase-root': { fontSize: '0.65rem' } }}
                            />
                            <Box>
                              <Paper sx={{ p: 1, mb: 1, borderRadius: 2 }}>
                                <Typography variant="caption" fontWeight="bold" sx={{ fontSize: '0.6rem' }}>
                                  Dr. Priya Sharma
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.55rem', display: 'block' }}>
                                  General Physician • 2.3 km
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                  <Star sx={{ fontSize: 10, color: '#FF9800', mr: 0.25 }} />
                                  <Typography variant="caption" sx={{ fontSize: '0.55rem' }}>4.8</Typography>
                                </Box>
                              </Paper>
                            </Box>
                          </Box>
                        )}
                      </Box>
                    </PhoneScreen>
                  </PhoneMockup>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Powerful Features Section */}
      <Box sx={{ py: { xs: 6, sm: 8 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            Powerful Features for Better Healthcare
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: 6, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            ArogoAI combines cutting-edge AI technology with deep understanding of Indian healthcare needs to deliver exceptional patient experiences.
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                title: "AI Symptom Checker",
                description: "Advanced AI analyzes your symptoms in real-time, providing accurate preliminary assessments in your local language.",
                icon: <MedicalServices />,
                color: "#667eea",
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
              },
              {
                title: "Regional Language Support",
                description: "Communicate in Hindi, Bengali, Tamil, Telugu, Marathi, and 8+ other regional languages with automatic detection.",
                icon: <Translate />,
                color: "#2196F3",
                features: ["हिन्दी", "বাংলা", "தமிழ்", "తెలుగు"]
              },
              {
                title: "Voice-First Interface",
                description: "Designed for users who prefer speaking over typing. Advanced voice recognition works even with regional accents.",
                icon: <VoiceChat />,
                color: "#E91E63",
                features: ["Accent recognition", "Offline capable"]
              },
              {
                title: "Works on Slow Networks",
                description: "Optimized for 2G/3G networks common in Tier 2 & 3 cities. Core features work even offline.",
                icon: <SignalWifi4Bar />,
                color: "#795548",
                features: ["Low bandwidth", "Offline mode"]
              }
            ].map((feature, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <FeatureCard>
                  <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ 
                      width: 60,
                      height: 60,
                      borderRadius: 3,
                      backgroundColor: `${feature.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2
                    }}>
                      {React.cloneElement(feature.icon, { 
                        sx: { fontSize: 30, color: feature.color } 
                      })}
                    </Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 2, flex: 1 }}>
                      {feature.description}
                    </Typography>
                    <Box>
                      {feature.features.map((feat, idx) => (
                        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <CheckCircle sx={{ fontSize: 16, color: feature.color, mr: 1 }} />
                          <Typography variant="body2" color="text.secondary">
                            {feat}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </FeatureCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ py: { xs: 6, sm: 8 }, backgroundColor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            How ArogoAI Works
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: 6, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Get healthcare assistance in just 4 simple steps. Our AI-powered platform makes healthcare accessible and efficient for everyone.
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                step: 1,
                title: "Start Conversation",
                description: "Open the app and start talking to our AI assistant in your preferred language - Hindi, English, or any regional language.",
                icon: <VoiceChat />,
                color: "#667eea",
                demo: "मुझे सिर दर्द और बुखार है"
              },
              {
                step: 2,
                title: "AI Analysis",
                description: "Our advanced AI asks relevant follow-up questions and analyzes your symptoms using medical knowledge databases.",
                icon: <MedicalServices />,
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
                <Card sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  height: '100%',
                  position: 'relative',
                  overflow: 'visible',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    transition: 'transform 0.3s ease'
                  }
                }}>
                  {/* Step number badge */}
                  <Box sx={{
                    position: 'absolute',
                    top: -15,
                    left: -15,
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '1.2rem'
                  }}>
                    {item.step}
                  </Box>

                  <Box sx={{ 
                    width: 60,
                    height: 60,
                    borderRadius: 3,
                    backgroundColor: `${item.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    mt: 2
                  }}>
                    {React.cloneElement(item.icon, { 
                      sx: { fontSize: 30, color: item.color } 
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
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Healthcare Made Simple Section */}
      <Box sx={{ py: { xs: 6, sm: 8 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            Healthcare Made Simple for Everyone
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: 6, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            ArogoAI is designed specifically for patients in Tier 2 & 3 cities who need quick, reliable healthcare guidance without the complexity.
          </Typography>

          <Grid container spacing={4}>
            {/* Benefits */}
            <Grid item xs={12} md={6}>
              <Grid container spacing={3}>
                {[
                  {
                    title: "Save Hours of Waiting",
                    description: "No more long queues at hospitals. Get instant health assessments and skip directly to confirmed appointments.",
                    icon: <AccessTime />,
                    color: "#4CAF50"
                  },
                  {
                    title: "Speak Your Language",
                    description: "Communicate comfortably in Hindi, Bengali, Tamil, Telugu, or any regional language you prefer.",
                    icon: <Translate />,
                    color: "#2196F3"
                  },
                  {
                    title: "100% Private & Secure",
                    description: "Your health information is encrypted and never shared. Complete privacy guaranteed with every interaction.",
                    icon: <Shield />,
                    color: "#9C27B0"
                  },
                  {
                    title: "Affordable Healthcare",
                    description: "Free pre-diagnosis and symptom checking. Pay only when you book actual doctor appointments.",
                    icon: <TrendingUp />,
                    color: "#FF9800"
                  }
                ].map((benefit, index) => (
                  <Grid item xs={12} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{
                        width: 50,
                        height: 50,
                        borderRadius: 2,
                        backgroundColor: `${benefit.color}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {React.cloneElement(benefit.icon, { 
                          sx: { fontSize: 24, color: benefit.color } 
                        })}
                      </Box>
                      <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {benefit.title}
                        </Typography>
                        <Typography color="text.secondary">
                          {benefit.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Testimonials */}
            <Grid item xs={12} md={6}>
              <Box sx={{ pl: { md: 4 } }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
                  What Our Users Say
                </Typography>
                
                {[
                  {
                    name: "Sunita Devi",
                    location: "Kanpur, Uttar Pradesh",
                    rating: 5,
                    testimonial: "ArogoAI ने मेरी जिंदगी आसान बना दी है। अब मुझे घंटों अस्पताल में इंतजार नहीं करना पड़ता। घर बैठे ही पता चल जाता है कि डॉक्टर से मिलना जरूरी है या नहीं।",
                    avatar: "S"
                  },
                  {
                    name: "Ramesh Kumar",
                    location: "Patna, Bihar",
                    rating: 5,
                    testimonial: "बहुत अच्छा ऐप है। हिंदी में बात कर सकते हैं और तुरंत पता चल जाता है कि क्या समस्या हो सकती है। डॉक्टर भी मिल जाते हैं पास में।",
                    avatar: "R"
                  },
                  {
                    name: "Lakshmi Reddy",
                    location: "Vizag, Andhra Pradesh",
                    rating: 5,
                    testimonial: "Very helpful app! I can speak in Telugu and it understands everything. My children also use it when they're not feeling well. Great for our family.",
                    avatar: "L"
                  }
                ].map((testimonial, index) => (
                  <TestimonialCard key={index} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: '#667eea' }}>
                        {testimonial.avatar}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {testimonial.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {testimonial.location}
                        </Typography>
                        <Rating value={testimonial.rating} readOnly size="small" sx={{ mt: 0.5 }} />
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', lineHeight: 1.5 }}>
                      "{testimonial.testimonial}"
                    </Typography>
                  </TestimonialCard>
                ))}

                {/* Trust Stats */}
                <Box sx={{ 
                  mt: 4, 
                  p: 3, 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: 3,
                  textAlign: 'center'
                }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Trusted by Thousands
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold" color="primary">
                        50K+
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Happy Patients
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold" color="primary">
                        2.5L+
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Consultations
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="h4" fontWeight="bold" color="primary">
                        95%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Accuracy Rate
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Doctor Dashboard Section */}
      <Box sx={{ py: { xs: 6, sm: 8 }, backgroundColor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            Join India's Smartest Healthcare Network
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: 6, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Connect with pre-screened patients, reduce no-shows, and grow your practice with ArogoAI's intelligent patient referral system.
          </Typography>

          <Grid container spacing={4} alignItems="center">
            {/* Doctor Dashboard Preview */}
            <Grid item xs={12} lg={6}>
              <Card sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Doctor Dashboard Preview
                </Typography>
                
                {/* Today's Schedule */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Today's Schedule
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Chip 
                      label="12 Scheduled" 
                      color="primary" 
                      size="small"
                    />
                    <Typography variant="body2" color="text.secondary">
                      Next: 2:30 PM
                    </Typography>
                  </Box>
                  
                  {[
                    { name: "Priya Sharma", condition: "Viral fever", time: "2:30 PM" },
                    { name: "Rajesh Kumar", condition: "Hypertension", time: "3:00 PM" }
                  ].map((appointment, index) => (
                    <Paper key={index} sx={{ p: 2, mb: 1, borderLeft: '3px solid #667eea' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {appointment.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Pre-diagnosis: {appointment.condition}
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="body2" fontWeight="bold">
                            {appointment.time}
                          </Typography>
                          <Chip label="ArogoAI Referral" size="small" color="success" />
                        </Box>
                      </Box>
                    </Paper>
                  ))}
                </Box>

                {/* Performance Stats */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    This Month's Performance
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                        <Typography variant="h4" fontWeight="bold" color="primary">
                          156
                        </Typography>
                        <Typography variant="body2">
                          New Patients
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                        <Typography variant="h4" fontWeight="bold" color="success.main">
                          4.9
                        </Typography>
                        <Typography variant="body2">
                          Avg Rating
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>

            {/* Doctor Benefits */}
            <Grid item xs={12} lg={6}>
              <Grid container spacing={3}>
                {[
                  {
                    title: "Quality Pre-Screened Patients",
                    description: "Receive patients with detailed pre-diagnosis reports, saving consultation time and improving patient outcomes.",
                    icon: <Group />
                  },
                  {
                    title: "Optimized Scheduling",
                    description: "Automated appointment booking with real-time calendar sync. Reduce no-shows by 60% with confirmed bookings.",
                    icon: <EventAvailable />
                  },
                  {
                    title: "Grow Your Practice",
                    description: "Expand your patient base in Tier 2 & 3 cities. Get discovered by patients who need your expertise most.",
                    icon: <TrendingUp />
                  },
                  {
                    title: "Easy Digital Integration",
                    description: "Simple onboarding process. Manage appointments, patient reports, and practice analytics from one dashboard.",
                    icon: <Assignment />
                  }
                ].map((benefit, index) => (
                  <Grid item xs={12} sm={6} lg={12} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{
                        width: 50,
                        height: 50,
                        borderRadius: 2,
                        backgroundColor: '#667eea20',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {React.cloneElement(benefit.icon, { 
                          sx: { fontSize: 24, color: '#667eea' } 
                        })}
                      </Box>
                      <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {benefit.title}
                        </Typography>
                        <Typography color="text.secondary">
                          {benefit.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <AnimatedButton
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    px: 3,
                    py: 1.5
                  }}
                >
                  Join as Doctor
                </AnimatedButton>
                <AnimatedButton
                  variant="outlined"
                  sx={{
                    borderColor: '#667eea',
                    color: '#667eea',
                    px: 3,
                    py: 1.5
                  }}
                >
                  Schedule Demo Call
                </AnimatedButton>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Security & Trust Section */}
      <Box sx={{ py: { xs: 6, sm: 8 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            Your Health Data is Safe with Us
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ 
              mb: 6, 
              maxWidth: 800, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            We understand the sensitivity of health information. ArogoAI is built with enterprise-grade security and follows all Indian healthcare data protection regulations.
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                title: "End-to-End Encryption",
                description: "All your conversations and health data are encrypted using military-grade AES-256 encryption. Even we cannot access your personal information.",
                icon: <Lock />,
                features: ["256-bit encryption", "Zero-knowledge architecture", "Secure data transmission"]
              },
              {
                title: "Regulatory Compliance",
                description: "Fully compliant with Indian healthcare regulations, DPDP Act 2023, and international standards like HIPAA and GDPR.",
                icon: <Verified />,
                features: ["DPDP Act 2023 compliant", "HIPAA standards", "ISO 27001 certified"]
              },
              {
                title: "Data Ownership",
                description: "You own your health data completely. Delete your account anytime and all your data is permanently removed from our systems.",
                icon: <Security />,
                features: ["Complete data control", "Right to deletion", "Data portability"]
              }
            ].map((security, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                  <Box sx={{
                    width: 70,
                    height: 70,
                    borderRadius: '50%',
                    backgroundColor: '#667eea20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2
                  }}>
                    {React.cloneElement(security.icon, { 
                      sx: { fontSize: 32, color: '#667eea' } 
                    })}
                  </Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {security.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 3 }}>
                    {security.description}
                  </Typography>
                  <Box>
                    {security.features.map((feature, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1, justifyContent: 'center' }}>
                        <CheckCircle sx={{ fontSize: 16, color: '#4CAF50', mr: 1 }} />
                        <Typography variant="body2" color="text.secondary">
                          {feature}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Medical Advisory Board */}
          <Box sx={{ mt: 6, textAlign: 'center' }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Medical Advisory Board
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              Our medical advisory board comprises leading healthcare professionals from top institutions across India, ensuring clinical accuracy and ethical healthcare practices.
            </Typography>
            
            <Grid container spacing={3} justifyContent="center">
              {[
                { name: "Dr. Rajesh Malhotra", title: "Chief of Orthopedics, AIIMS Delhi" },
                { name: "Dr. Sunita Maheshwari", title: "Senior Physician, PGI Chandigarh" },
                { name: "Dr. Arun Kumar", title: "Digital Health Expert, NIMHANS" }
              ].map((doctor, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <Paper sx={{ p: 2, borderRadius: 2 }}>
                    <Avatar sx={{ width: 60, height: 60, mx: 'auto', mb: 1, bgcolor: '#667eea' }}>
                      {doctor.name.split(' ')[1][0]}
                    </Avatar>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {doctor.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {doctor.title}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* Final CTA Section */}
      <Box sx={{ 
        py: { xs: 6, sm: 8 }, 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              fontSize: { xs: '1.75rem', md: '3rem' }
            }}
          >
            Ready to Transform Your Healthcare Experience?
          </Typography>
          <Typography
            variant="h6"
            sx={{ 
              mb: 4, 
              maxWidth: 600, 
              mx: 'auto',
              opacity: 0.9,
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Join thousands of users who have already reduced their hospital waiting times by 80% with ArogoAI. Download now and get your first health assessment free.
          </Typography>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: 2, 
            mb: 6, 
            flexDirection: { xs: 'column', sm: 'row' },
            maxWidth: 600,
            mx: 'auto'
          }}>
            <AnimatedButton
              variant="contained"
              size="large"
              startIcon={<Android />}
              sx={{
                backgroundColor: '#000',
                color: 'white',
                px: 4,
                py: 2,
                borderRadius: 3,
                textTransform: 'none',
                minHeight: 56,
                flex: 1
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
                px: 4,
                py: 2,
                borderRadius: 3,
                textTransform: 'none',
                minHeight: 56,
                flex: 1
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
                px: 4,
                py: 2,
                borderRadius: 3,
                textTransform: 'none',
                borderWidth: 2,
                minHeight: 56,
                flex: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              Try on<br />Web Browser
            </AnimatedButton>
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                Free
              </Typography>
              <Typography sx={{ opacity: 0.9 }}>
                Pre-diagnosis & Symptom Checking
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                24/7
              </Typography>
              <Typography sx={{ opacity: 0.9 }}>
                Available Anytime, Anywhere
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                10+
              </Typography>
              <Typography sx={{ opacity: 0.9 }}>
                Regional Languages Supported
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 6, backgroundColor: '#1a1a1a', color: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ bgcolor: '#667eea', mr: 2, width: 50, height: 50 }}>
                  <MedicalServices />
                </Avatar>
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    ArogoAI
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Healthcare Simplified
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3, lineHeight: 1.6 }}>
                Making quality healthcare accessible to everyone in Tier 2 & 3 cities of India through AI-powered pre-diagnosis and smart doctor recommendations.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {[Facebook, Twitter, Instagram, LinkedIn, YouTube].map((Icon, index) => (
                  <IconButton key={index} sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#667eea' } }}>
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
                  sx={{ 
                    color: 'rgba(255,255,255,0.7)', 
                    mb: 1, 
                    cursor: 'pointer',
                    '&:hover': { color: 'white' }
                  }}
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
                  sx={{ 
                    color: 'rgba(255,255,255,0.7)', 
                    mb: 1, 
                    cursor: 'pointer',
                    '&:hover': { color: 'white' }
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Contact
              </Typography>
              
              {[
                { icon: <Email />, label: "Email", value: "support@arogoai.com" },
                { icon: <Phone />, label: "Phone", value: "+91 1800-123-4567" },
                { icon: <LocationCity />, label: "Address", value: "Bangalore, Karnataka\nIndia" }
              ].map((contact, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                  {React.cloneElement(contact.icon, { sx: { mr: 2, color: 'rgba(255,255,255,0.7)', mt: 0.5 } })}
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      {contact.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      {contact.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Grid>
          </Grid>

          <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2
          }}>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              © 2024 ArogoAI. All rights reserved. Making healthcare accessible for everyone.
            </Typography>
            <Box sx={{ display: 'flex', gap: 3 }}>
              {['Terms', 'Privacy', 'Cookies', 'Legal'].map((link, index) => (
                <Typography
                  key={index}
                  variant="body2"
                  sx={{ 
                    color: 'rgba(255,255,255,0.7)', 
                    cursor: 'pointer',
                    '&:hover': { color: 'white' }
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
      
    </Box>
  );
};

export default ModernLandingPage;