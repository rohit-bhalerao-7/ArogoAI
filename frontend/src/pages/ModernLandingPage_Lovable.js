import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Avatar,
  IconButton,
  TextField,
  Paper,
  Chip,
  Card,
  CardContent,
  Rating,
  Menu,
  MenuItem,
  Divider,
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
  Translate,
  VoiceChat,
  Apple,
  Android,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Shield,
  AccessTime,
  Send,
  Mic,
  Person,
  FiberManualRecord,
  Circle,
  Smartphone,
  CheckCircle,
  Security,
  VerifiedUser,
  BusinessCenter,
  Schedule,
  TrendingUp,
  Star,
  Phone,
  EmojiEvents,
  People as UserCheck,
} from '@mui/icons-material';

// Styled Components matching Lovable design exactly
const HeroSection = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
  },
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  },
}));

const ChatInterface = styled(Paper)(({ theme }) => ({
  backgroundColor: 'white',
  borderRadius: '24px',
  overflow: 'hidden',
  boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
  maxWidth: '400px',
  margin: '0 auto',
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  border: '1px solid #e0e7ff',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(34, 211, 238, 0.15)',
  },
}));

const TestimonialCard = styled(Card)(({ theme }) => ({
  background: 'white',
  border: '1px solid #e0e7ff',
  borderRadius: '16px',
  padding: theme.spacing(3),
  height: '100%',
}));

const ModernLandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [languageAnchor, setLanguageAnchor] = useState(null);
  const navigate = useNavigate();
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', message: "नमस्ते! मैं आपका स्वास्थ्य सहायक हूँ। आप कैसा महसूस कर रहे हैं?" },
    { type: 'user', message: "I have been having headaches and fever since yesterday" },
    { type: 'bot', message: "I understand. Let me ask a few more questions to help assess your condition..." }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');

  // Navigation handlers
  const handleLanguageClick = (event) => setLanguageAnchor(event.currentTarget);
  const handleLanguageClose = () => setLanguageAnchor(null);
  const handleStartDiagnosis = () => {
    try {
      // Reuse existing consultation if present
      let consultationId = localStorage.getItem('consultationId');
      if (!consultationId) {
        // Generate a lightweight client-side ID that backend accepts
        consultationId = 'consultation_' + Date.now().toString(36);
        localStorage.setItem('consultationId', consultationId);
      }
      navigate(`/consultation/chat/${consultationId}`);
    } catch (e) {
      console.error('Failed to start consultation', e);
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Chat handlers
  const handleSendMessage = () => {
    if (currentMessage.trim()) {
      setChatMessages([...chatMessages, { type: 'user', message: currentMessage }]);
      setCurrentMessage('');
    }
  };

  return (
    <Box>
      {/* Navigation - Fixed Header */}
      <Box sx={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
      }}>
        <Container maxWidth="xl">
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
                bgcolor: '#22D3EE', 
                mr: 2,
                width: 40,
                height: 40
              }}>
                <MedicalServices />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="bold" color="#0891B2">
                  ArogoAI
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                  Healthcare Simplified
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Button color="inherit" sx={{ fontWeight: 500 }} onClick={() => scrollTo('features')}>Features</Button>
                <Button color="inherit" sx={{ fontWeight: 500 }} onClick={() => scrollTo('how-it-works')}>How It Works</Button>
                <Button color="inherit" sx={{ fontWeight: 500 }} onClick={() => scrollTo('for-patients')}>For Patients</Button>
                <Button color="inherit" sx={{ fontWeight: 500 }} onClick={() => scrollTo('for-doctors')}>For Doctors</Button>
                <Button color="inherit" sx={{ fontWeight: 500 }} onClick={() => scrollTo('trust-security')}>Security</Button>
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
                  fontSize: '0.85rem',
                  display: { xs: 'none', sm: 'flex' }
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
                  background: '#0891B2',
                  color: 'white',
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    background: '#0e7490',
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
      <HeroSection id="home">
        <Container maxWidth="xl" sx={{
          position: 'relative',
          zIndex: 2,
          pt: { xs: 16, md: 12 },
          pb: { xs: 8, md: 10 },
          px: { xs: 3, md: 6 }
        }}>
          <Grid container spacing={8} alignItems="center">
            {/* Left Content */}
            <Grid item xs={12} lg={6}>
              <Box sx={{ color: 'white', mb: 4 }}>
                {/* AI Badge */}
                <Chip
                  icon={<Circle sx={{ fontSize: '12px !important', color: '#67e8f9' }} />}
                  label="AI-Powered Healthcare"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(12px)',
                    color: 'white',
                    fontWeight: 400,
                    fontSize: '0.875rem',
                    px: 2,
                    py: 0.5,
                    mb: 4,
                    borderRadius: 8,
                  }}
                />

                {/* Main Heading */}
                <Box sx={{ mb: 4 }}>
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '3rem', sm: '4rem', lg: '5rem', xl: '6rem' },
                      fontWeight: 700,
                      lineHeight: 1.1,
                      mb: 2,
                    }}
                  >
                    Skip the Queue.
                  </Typography>
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '3rem', sm: '4rem', lg: '5rem', xl: '6rem' },
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: '#FED502',
                      mb: 2,
                    }}
                  >
                    Smarter Pre-Diagnosis.
                  </Typography>
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '3rem', sm: '4rem', lg: '5rem', xl: '6rem' },
                      fontWeight: 700,
                      lineHeight: 1.1,
                    }}
                  >
                    Faster Care.
                  </Typography>
                </Box>

                {/* Description */}
                <Typography
                  variant="h6"
                  sx={{
                    color: 'rgba(255,255,255,0.9)',
                    mb: 6,
                    lineHeight: 1.6,
                    maxWidth: '600px',
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    fontWeight: 400,
                  }}
                >
                  Get instant AI-powered health assessments and connect with 
                  nearby doctors in your local language. Reducing waiting 
                  times for healthcare in Tier 2 & 3 cities across India.
                </Typography>

                {/* CTA Buttons */}
                <Box sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 2,
                  mb: 8,
                }}>
                  <AnimatedButton
                    variant="contained"
                    size="large"
                    startIcon={<MedicalServices />}
                    onClick={handleStartDiagnosis}
                    sx={{
                      backgroundColor: '#0891B2',
                      color: '#FFFFFF',
                      fontWeight: 600,
                      px: 4,
                      py: 2,
                      fontSize: '1.125rem',
                      borderRadius: 2,
                      textTransform: 'none',
                      minHeight: 'auto',
                      '&:hover': {
                        backgroundColor: '#0e7490',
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
                      backgroundColor: 'white',
                      color: '#000000',
                      fontWeight: 600,
                      px: 4,
                      py: 2,
                      fontSize: '1.125rem',
                      borderRadius: 2,
                      textTransform: 'none',
                      borderWidth: 2,
                      minHeight: 'auto',
                      '&:hover': {
                        backgroundColor: '#f2f2f2',
                        borderColor: 'white'
                      }
                    }}
                  >
                    Watch Demo
                  </AnimatedButton>
                </Box>

                {/* Trust Indicators */}
                <Box sx={{ 
                  display: 'flex', 
                  flexWrap: 'wrap',
                  gap: 4, 
                  alignItems: 'center',
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.8)'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Shield sx={{ fontSize: 20 }} />
                    <Typography variant="body2">100% Private & Secure</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Language sx={{ fontSize: 20 }} />
                    <Typography variant="body2">10+ Regional Languages</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTime sx={{ fontSize: 20 }} />
                    <Typography variant="body2">24/7 Available</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Right Content - Chat Interface Mockup */}
            <Grid item xs={12} lg={6}>
              <Box sx={{ position: 'relative', maxWidth: 400, mx: 'auto' }}>
                <ChatInterface>
                  {/* Chat Header */}
                  <Box sx={{ 
                    background: 'linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)',
                    p: 2,
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2 
                  }}>
                    <Avatar sx={{ 
                      width: 40, 
                      height: 40, 
                      bgcolor: 'rgba(255,255,255,0.2)' 
                    }}>
                      <Person sx={{ color: 'white' }} />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" fontWeight="600" color="white">
                        ArogoAI Assistant
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <FiberManualRecord sx={{ fontSize: 8, color: '#4ade80' }} />
                        <Typography variant="caption" color="rgba(255,255,255,0.8)" sx={{ fontSize: '0.8rem' }}>
                          Online
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Mic sx={{ fontSize: 20, color: 'rgba(255,255,255,0.8)' }} />
                      <Chip 
                        label="हिन्दी" 
                        size="small" 
                        sx={{ 
                          bgcolor: 'rgba(255,255,255,0.2)', 
                          color: 'white', 
                          fontSize: '0.75rem',
                          height: 24
                        }} 
                      />
                    </Box>
                  </Box>

                  {/* Chat Messages */}
                  <Box sx={{ p: 2, minHeight: 400, backgroundColor: '#f8fafc' }}>
                    {chatMessages.map((msg, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                          mb: 2,
                          gap: 1.5,
                          alignItems: 'flex-start'
                        }}
                      >
                        {msg.type === 'bot' && (
                          <Avatar sx={{ 
                            width: 32, 
                            height: 32, 
                            bgcolor: '#0891B2',
                            flexShrink: 0
                          }}>
                            <Person sx={{ fontSize: 16, color: 'white' }} />
                          </Avatar>
                        )}
                        <Paper
                          sx={{
                            p: 1.5,
                            maxWidth: '75%',
                            backgroundColor: msg.type === 'user' ? '#0891B2' : 'white',
                            color: msg.type === 'user' ? 'white' : '#374151',
                            borderRadius: 2,
                            boxShadow: msg.type === 'user' ? 'none' : '0 1px 3px rgba(0,0,0,0.1)',
                            fontSize: '0.875rem',
                          }}
                        >
                          <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                            {msg.message}
                          </Typography>
                        </Paper>
                      </Box>
                    ))}

                    {/* Input Area */}
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1, 
                      mt: 2,
                      bg: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      p: 0.5
                    }}>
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
                            border: 'none',
                            '& fieldset': { border: 'none' },
                            '&:hover fieldset': { border: 'none' },
                            '&.Mui-focused fieldset': { border: 'none' },
                          },
                          '& .MuiInputBase-input': {
                            fontSize: '0.875rem',
                            py: 1
                          }
                        }}
                      />
                      <IconButton
                        sx={{
                          bgcolor: '#0891B2',
                          color: 'white',
                          width: 36,
                          height: 36,
                          '&:hover': { bgcolor: '#0e7490' }
                        }}
                      >
                        <Mic sx={{ fontSize: 16 }} />
                      </IconButton>
                      <IconButton
                        onClick={handleSendMessage}
                        sx={{
                          bgcolor: '#0891B2',
                          color: 'white',
                          width: 36,
                          height: 36,
                          '&:hover': { bgcolor: '#0e7490' }
                        }}
                      >
                        <Send sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </Box>
                </ChatInterface>

                {/* Floating Yellow Circle */}
                <Box sx={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 80,
                  height: 80,
                  bgcolor: '#FED502',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 25px rgba(254, 213, 2, 0.3)',
                  transform: 'translate(16px, -16px)',
                }}>
                  <AccessTime sx={{ fontSize: 32, color: '#0891B2' }} />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

  {/* Mobile App Section (simplified store badges) */}
  <Box id="mobile" sx={{ py: 8, backgroundColor: 'white' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#1f2937' }}>
              Available on All Platforms
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 6 }}>
              Download our mobile app or use directly in your web browser. 
              Healthcare access has never been this convenient.
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mb: 6 }}>
              <Button
                variant="contained"
                startIcon={<Apple />}
                sx={{
                  bgcolor: '#000',
                  color: 'white',
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#333' }
                }}
              >
                App Store
              </Button>
              <Button
                variant="contained"
                startIcon={<Android />}
                sx={{
                  bgcolor: '#4285f4',
                  color: 'white',
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#3367d6' }
                }}
              >
                Play Store
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#0891B2',
                  color: '#0891B2',
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': { 
                    bgcolor: '#0891B2',
                    color: 'white'
                  }
                }}
              >
                Open Web App
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

  {/* Features Section */}
  <Box id="features" sx={{ py: 8, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#1f2937' }}>
              Powerful Features
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
              Everything you need for modern healthcare - powered by AI and designed for everyone.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                title: "AI Symptom Checker",
                description: "Advanced AI analyzes your symptoms in real-time, providing accurate assessments in your local language.",
                icon: <MedicalServices sx={{ fontSize: 40, color: '#0891B2' }} />
              },
              {
                title: "Smart Reports",
                description: "Get comprehensive health reports that are easy to understand and share with doctors.",
                icon: <Assignment sx={{ fontSize: 40, color: '#0891B2' }} />
              },
              {
                title: "Find Nearby Doctors",
                description: "Locate qualified doctors in your area with real-time availability and instant booking.",
                icon: <LocationOn sx={{ fontSize: 40, color: '#0891B2' }} />
              },
              {
                title: "Instant Booking",
                description: "Book appointments instantly without waiting in queues or complex procedures.",
                icon: <EventAvailable sx={{ fontSize: 40, color: '#0891B2' }} />
              },
              {
                title: "Multi-Language Support",
                description: "Communicate in Hindi, Bengali, Tamil, Telugu, and 10+ regional languages.",
                icon: <Translate sx={{ fontSize: 40, color: '#0891B2' }} />
              },
              {
                title: "Voice Interface",
                description: "Speak naturally about your symptoms - our AI understands regional accents perfectly.",
                icon: <VoiceChat sx={{ fontSize: 40, color: '#0891B2' }} />
              }
            ].map((feature, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <FeatureCard>
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box sx={{ mb: 3 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </FeatureCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

  {/* How It Works Section */}
  <Box id="how-it-works" sx={{ py: 8, backgroundColor: 'white' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#1f2937' }}>
              How It Works
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Get healthcare in just 4 simple steps
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                step: "01",
                title: "Tell Us Your Symptoms",
                description: "Describe how you're feeling in your own words, in any language you're comfortable with."
              },
              {
                step: "02", 
                title: "AI Analysis",
                description: "Our advanced AI analyzes your symptoms and asks relevant follow-up questions."
              },
              {
                step: "03",
                title: "Get Your Report", 
                description: "Receive a detailed pre-diagnosis report with possible conditions and recommendations."
              },
              {
                step: "04",
                title: "Connect with Doctors",
                description: "Book appointments with qualified doctors near you for further consultation."
              }
            ].map((item, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <Box sx={{ textAlign: 'center', p: 3 }}>
                  <Typography 
                    variant="h2" 
                    fontWeight="bold" 
                    sx={{ 
                      color: '#22D3EE',
                      mb: 2,
                      fontSize: '3rem',
                      opacity: 0.8
                    }}
                  >
                    {item.step}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {item.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

  {/* Testimonials / For Patients Section */}
  <Box id="for-patients" sx={{ py: 8, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#1f2937' }}>
              What Our Users Say
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Join thousands of satisfied users who trust ArogoAI for their healthcare needs
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                name: "Priya Sharma",
                location: "Kanpur, UP",
                rating: 5,
                review: "ArogoAI saved me hours of waiting. The AI diagnosis was spot-on and I found a great doctor nearby. Highly recommended!"
              },
              {
                name: "Rajesh Kumar", 
                location: "Patna, Bihar",
                rating: 5,
                review: "Being able to describe my symptoms in Hindi was so helpful. The app is user-friendly and the doctors are excellent."
              },
              {
                name: "Dr. Anita Mehta",
                location: "Indore, MP", 
                rating: 5,
                review: "As a doctor, I appreciate the quality of pre-diagnosis reports. It helps me understand patient concerns better."
              }
            ].map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <TestimonialCard>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ mr: 2, bgcolor: '#22D3EE' }}>
                      {testimonial.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {testimonial.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {testimonial.location}
                      </Typography>
                    </Box>
                  </Box>
                  <Rating value={testimonial.rating} readOnly size="small" sx={{ mb: 2 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    "{testimonial.review}"
                  </Typography>
                </TestimonialCard>
              </Grid>
            ))}
          </Grid>

          {/* Stats */}
          <Box sx={{ mt: 8, textAlign: 'center' }}>
            <Grid container spacing={4}>
              <Grid item xs={12} sm={4}>
                <Typography variant="h3" fontWeight="bold" color="#0891B2">
                  50K+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Happy Patients
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h3" fontWeight="bold" color="#0891B2">
                  95%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Accuracy Rate
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h3" fontWeight="bold" color="#0891B2">
                  24/7
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Available Support
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* Mobile Experience Showcase (detailed phone mockups) */}
      <Box sx={{ py: 10, backgroundColor: 'white' }} id="mobile-showcase">
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#111827' }}>
              Experience ArogoAI on Mobile
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 900, mx: 'auto' }}>
              Voice-first, multilingual & offline-aware design tailored for Tier 2 & 3 cities.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 6, overflowX: 'auto', pb: 4, px: 2 }}>
            {/* Phone Frame Helper */}
            {[
              { key: 'launch', bg: '#ffffff', header: ['Skip the Queue.', 'Smarter Pre-Diagnosis.', 'Faster Care.'], centerIcon: <Smartphone sx={{ fontSize: 48, color: 'white' }} />, gradient: 'linear-gradient(135deg,#22D3EE,#0891B2)' },
              { key: 'location', bg: 'linear-gradient(to bottom,#eff6ff,#ffffff)', icon: <LocationOn sx={{ fontSize: 56, color: '#0891B2' }} />, title: 'Find Nearby Doctors', subtitle: 'Enable location for accurate matches', cta: 'Allow Location Access' },
              { key: 'chat', gradient: 'linear-gradient(135deg,#22D3EE,#0891B2)', chat: true },
              { key: 'report', report: true },
              { key: 'doctors', doctors: true }
            ].map((phone) => (
              <Box key={phone.key} sx={{ position: 'relative', flex: '0 0 auto' }}>
                <Box sx={{ width: 256, height: 480, bgcolor: '#111827', borderRadius: '40px', p: 1.2, boxShadow: '0 10px 30px rgba(0,0,0,0.25)' }}>
                  <Box sx={{ position: 'relative', borderRadius: '34px', width: '100%', height: '100%', overflow: 'hidden', bgcolor: phone.gradient ? 'transparent' : phone.bg }}>
                    {/* Notch */}
                    <Box sx={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', width: 64, height: 4, bgcolor: 'rgba(0,0,0,0.15)', borderRadius: 2 }} />
                    {/* Launch Screen */}
                    {phone.key === 'launch' && (
                      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 4, background: phone.gradient }}>
                        <Box sx={{ width: 80, height: 80, borderRadius: 6, background: 'linear-gradient(135deg,#22D3EE,#0891B2)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.25)' }}>
                          {phone.centerIcon}
                        </Box>
                        {phone.header.map((line, idx) => (
                          <Typography key={idx} sx={{ fontWeight: 600, color: 'white', fontSize: 18, lineHeight: 1.2 }}>
                            {line}
                          </Typography>
                        ))}
                        <Box sx={{ mt: 6, width: 48, height: 48, border: '4px solid #22D3EE', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                      </Box>
                    )}
                    {/* Location Screen */}
                    {phone.key === 'location' && (
                      <Box sx={{ p: 3, pt: 10, height: '100%', display: 'flex', flexDirection: 'column', background: phone.bg }}>
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Box sx={{ width: 192, height: 192, bgcolor: '#e0f2fe', borderRadius: '96px', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
                            {phone.icon}
                          </Box>
                          <Typography sx={{ fontWeight: 600, fontSize: 18, textAlign: 'center', mb: 1 }}>{phone.title}</Typography>
                          <Typography sx={{ fontSize: 12, color: 'text.secondary', textAlign: 'center', mb: 3 }}>{phone.subtitle}</Typography>
                          <Button variant="contained" size="small" sx={{ background: '#0891B2', textTransform: 'none', fontSize: 12, borderRadius: 4, mb: 1 }}>Allow Location Access</Button>
                          <Button size="small" sx={{ textTransform: 'none', fontSize: 11 }}>Skip for now</Button>
                        </Box>
                      </Box>
                    )}
                    {/* Chat Screen */}
                    {phone.chat && (
                      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(135deg,#22D3EE,#0891B2)' }}>
                        <Box sx={{ p: 3, pt: 10, borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                          <Typography sx={{ color: 'white', fontWeight: 600, fontSize: 14 }}>ArogoAI Assistant</Typography>
                          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>हिन्दी में बात करें</Typography>
                        </Box>
                        <Box sx={{ flex: 1, p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                          <Box sx={{ bgcolor: 'rgba(255,255,255,0.15)', p: 1.2, borderRadius: 2 }}>
                            <Typography sx={{ color: 'white', fontSize: 12 }}>नमस्ते! आज आप कैसा महसूस कर रहे हैं?</Typography>
                          </Box>
                          <Box sx={{ bgcolor: 'white', p: 1.2, borderRadius: 2, alignSelf: 'flex-end', maxWidth: '80%' }}>
                            <Typography sx={{ color: '#0891B2', fontSize: 12 }}>सिर दर्द और बुखार है</Typography>
                          </Box>
                          <Box sx={{ bgcolor: 'rgba(255,255,255,0.15)', p: 1.2, borderRadius: 2 }}>
                            <Typography sx={{ color: 'white', fontSize: 12 }}>कब से हो रहा है? और क्या अन्य लक्षण हैं?</Typography>
                          </Box>
                        </Box>
                        <Box sx={{ p: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.15)', borderRadius: 999, p: 0.5 }}>
                            <TextField variant="standard" placeholder="अपने लक्षण बताएं..." InputProps={{ disableUnderline: true }} sx={{ flex: 1, '& input': { color: 'white', fontSize: 12, px: 1 } }} />
                            <IconButton size="small" sx={{ color: 'white' }}><Send sx={{ fontSize: 16 }} /></IconButton>
                          </Box>
                        </Box>
                      </Box>
                    )}
                    {/* Report Screen */}
                    {phone.report && (
                      <Box sx={{ p: 3, pt: 10, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'white' }}>
                        <Typography sx={{ fontWeight: 600, mb: 2, fontSize: 16 }}>Pre-Diagnosis Report</Typography>
                        <Box sx={{ bgcolor: '#fef2f2', border: '1px solid #fecaca', borderRadius: 2, p: 1.5, mb: 2 }}>
                          <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#b91c1c', mb: 0.5 }}>Possible Conditions</Typography>
                          <Typography sx={{ fontSize: 12, color: '#b91c1c' }}>Viral Fever <Chip size="small" label="High" sx={{ ml: 1, bgcolor: '#fee2e2', color: '#b91c1c', height: 18 }} /></Typography>
                          <Typography sx={{ fontSize: 12, color: '#b45309', mt: 0.5 }}>Common Cold <Chip size="small" label="Medium" sx={{ ml: 1, bgcolor: '#fef9c3', color: '#b45309', height: 18 }} /></Typography>
                        </Box>
                        <Box sx={{ bgcolor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 2, p: 1.5 }}>
                          <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#1d4ed8', mb: 0.5 }}>Recommended Actions</Typography>
                          <Typography sx={{ fontSize: 11, color: '#1e3a8a' }}>• Rest & hydration<br/>• Monitor temperature<br/>• Consult if worsens</Typography>
                        </Box>
                        <Button variant="contained" size="small" sx={{ mt: 'auto', background: '#0891B2', textTransform: 'none', fontSize: 11 }}>Find Nearby Doctors</Button>
                      </Box>
                    )}
                    {/* Doctors List Screen */}
                    {phone.doctors && (
                      <Box sx={{ p: 3, pt: 10, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'white' }}>
                        <Typography sx={{ fontWeight: 600, mb: 2, fontSize: 16 }}>Nearby Doctors</Typography>
                        <TextField size="small" placeholder="Search doctors..." fullWidth sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: 12, height: 36 } }} />
                        {[{ name: 'Dr. Priya Sharma', spec: 'General Physician', rating: '4.8', meta: '2.3 km • Available now', color: '#eff6ff' }, { name: 'Dr. Rajesh Kumar', spec: 'Internal Medicine', rating: '4.5', meta: '3.1 km • Next: 2:30 PM', color: '#f5f3ff' }].map((doc, i) => (
                          <Box key={i} sx={{ display: 'flex', flexDirection: 'column', border: '1px solid #e5e7eb', borderRadius: 2, p: 1.2, mb: 1.2, bgcolor: doc.color }}>
                            <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{doc.name}</Typography>
                            <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>{doc.spec}</Typography>
                            <Typography sx={{ fontSize: 10, color: 'text.secondary', mt: 0.5 }}>⭐ {doc.rating} • {doc.meta}</Typography>
                          </Box>
                        ))}
                      </Box>
                    )}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Doctor Section */}
      <Box id="for-doctors" sx={{ py: 12, backgroundColor: '#f9fafb' }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: 8 }}>
            <Chip icon={<Person sx={{ fontSize: 16 }} />} label="For Healthcare Professionals" sx={{ mb: 3, background: '#dcfce7', color: '#166534', fontWeight: 500 }} />
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#111827' }}>Join India's Smartest Healthcare Network</Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 900 }}>
              Connect with pre-screened patients, reduce no-shows, and grow your practice with ArogoAI's intelligent referral system.
            </Typography>
          </Box>
          <Grid container spacing={10} alignItems="flex-start">
            {/* Dashboard Preview */}
            <Grid item xs={12} lg={6}>
              <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>Doctor Dashboard Preview</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Streamlined interface for healthcare professionals</Typography>
              <Paper elevation={3} sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ background: 'linear-gradient(135deg,#22D3EE,#0891B2)', p: 3, color: 'white' }}>
                  <Typography fontWeight={600}>Today's Schedule</Typography>
                  <Box sx={{ display: 'flex', gap: 2, mt: 1, fontSize: 14 }}>
                    <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', px: 2, py: 0.5, borderRadius: 999 }}>12 Scheduled</Box>
                    <Typography sx={{ color: 'rgba(255,255,255,0.85)' }}>Next: 2:30 PM</Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 3 }}>
                  {[
                    { name: 'Priya Sharma', pre: 'Viral fever', color: '#eff6ff', time: '2:30 PM' },
                    { name: 'Rajesh Kumar', pre: 'Hypertension', color: '#f5f3ff', time: '3:00 PM' }
                  ].map((apt, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: apt.color, borderRadius: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: '#e5e7eb' }}>{apt.name.charAt(0)}</Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{apt.name}</Typography>
                        <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>Pre-diagnosis: {apt.pre}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#0891B2' }}>{apt.time}</Typography>
                        <Chip size="small" label="ArogoAI Referral" sx={{ mt: 0.5, bgcolor: '#dcfce7', color: '#166534', height: 20, fontSize: 10 }} />
                      </Box>
                    </Box>
                  ))}
                  <Divider sx={{ my: 3 }} />
                  <Typography fontWeight={600} sx={{ mb: 2 }}>This Month's Performance</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper variant="outlined" sx={{ textAlign: 'center', p: 2, borderRadius: 2, bgcolor: '#f0fdf4' }}>
                        <Typography sx={{ fontSize: 26, fontWeight: 700, color: '#16a34a' }}>156</Typography>
                        <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>New Patients</Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper variant="outlined" sx={{ textAlign: 'center', p: 2, borderRadius: 2, bgcolor: '#eff6ff' }}>
                        <Typography sx={{ fontSize: 26, fontWeight: 700, color: '#2563eb' }}>4.9</Typography>
                        <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>Avg Rating</Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Paper>
            </Grid>
            {/* Benefits & Testimonials */}
            <Grid item xs={12} lg={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 6 }}>
                {[
                  { icon: UserCheck, title: 'Quality Pre-Screened Patients', desc: 'Receive patients with detailed pre-diagnosis reports, saving consultation time and improving outcomes.', color: '#16a34a' },
                  { icon: Schedule, title: 'Optimized Scheduling', desc: 'Automated appointment booking with real-time calendar sync. Reduce no-shows significantly.', color: '#2563eb' },
                  { icon: TrendingUp, title: 'Grow Your Practice', desc: 'Expand patient base across Tier 2 & 3 cities with intelligent discovery & referrals.', color: '#7e22ce' },
                  { icon: Smartphone, title: 'Easy Digital Integration', desc: 'Simple onboarding. Manage appointments, reports & analytics in one dashboard.', color: '#ea580c' }
                ].map((b, i) => (
                  <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ width: 56, height: 56, bgcolor: '#f3f4f6', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <b.icon sx={{ fontSize: 30, color: b.color }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 600, mb: 0.5 }}>{b.title}</Typography>
                      <Typography sx={{ fontSize: 13, color: 'text.secondary', lineHeight: 1.5 }}>{b.desc}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 6 }}>
                <Button variant="contained" startIcon={<UserCheck />} sx={{ flex: 1, background: '#0891B2', textTransform: 'none', fontWeight: 600 }}>Join as Doctor</Button>
                <Button variant="outlined" startIcon={<Phone />} sx={{ flex: 1, textTransform: 'none', fontWeight: 600, borderColor: '#0891B2', color: '#0891B2', '&:hover': { bgcolor: '#0891B2', color: 'white' } }}>Schedule Demo Call</Button>
              </Box>
              <Paper sx={{ p: 3, bgcolor: '#f0fdf4', borderRadius: 3 }}>
                <Typography fontWeight={600} sx={{ mb: 2 }}>What Doctors Are Saying</Typography>
                {[{ name: 'Dr. Amit Patel', loc: 'Surat', spec: 'General Physician', text: 'Patients come prepared with detailed symptoms—consultations are more efficient now.' }, { name: 'Dr. Meera Singh', loc: 'Indore', spec: 'Internal Medicine', text: 'Patient volume increased by 40%. Pre-diagnosis reports are incredibly helpful.' }].map((t, i) => (
                  <Paper key={i} variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, bgcolor: 'white' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 40, height: 40, bgcolor: '#e5e7eb', mr: 1 }}>{t.name.charAt(0)}</Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{t.name}</Typography>
                        <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>{t.spec} • {t.loc}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 0.3 }}>
                        {[...Array(5)].map((_, s) => <Star key={s} sx={{ fontSize: 16, color: '#facc15' }} />)}
                      </Box>
                    </Box>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary', mt: 1, lineHeight: 1.5 }}>“{t.text}”</Typography>
                  </Paper>
                ))}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Trust & Security Section */}
      <Box id="trust-security" sx={{ py: 12, background: 'linear-gradient(to bottom right,#ecfeff,#eef2ff,#f0fdfa)' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 10 }}>
            <Chip icon={<Shield sx={{ fontSize: 16 }} />} label="Trust & Security" sx={{ mb: 3, background: '#dbeafe', color: '#1e3a8a', fontWeight: 500 }} />
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 3, color: '#111827' }}>Your Health Data is Safe with Us</Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 960, mx: 'auto' }}>
              Enterprise-grade security with compliance to Indian regulations & international standards. You own your data.
            </Typography>
          </Box>
          <Grid container spacing={4} sx={{ mb: 10 }}>
            {[
              { icon: Security, title: 'End-to-End Encryption', desc: 'AES-256 encryption, zero-knowledge architecture & secure transmission.', bullets: ['256-bit encryption', 'Zero-knowledge', 'Secure channel'], color: '#dbeafe', iconColor: '#2563eb' },
              { icon: Assignment, title: 'Regulatory Compliance', desc: 'DPDP Act 2023 aligned. HIPAA-informed practices & ISO 27001 ready.', bullets: ['DPDP compliant', 'HIPAA aligned', 'ISO 27001'], color: '#dcfce7', iconColor: '#16a34a' },
              { icon: VerifiedUser, title: 'Data Ownership', desc: 'Full control—export or permanently delete your data anytime.', bullets: ['Right to delete', 'Data portability', 'User controlled'], color: '#ede9fe', iconColor: '#7e22ce' }
            ].map((f, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper sx={{ p: 4, borderRadius: 4, height: '100%' }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: 4, bgcolor: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
                    <f.icon sx={{ fontSize: 36, color: f.iconColor }} />
                  </Box>
                  <Typography fontWeight={700} sx={{ mb: 1 }}>{f.title}</Typography>
                  <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 2, lineHeight: 1.6 }}>{f.desc}</Typography>
                  {f.bullets.map((b, bi) => (
                    <Box key={bi} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <CheckCircle sx={{ fontSize: 16, color: '#22c55e' }} />
                      <Typography sx={{ fontSize: 13 }}>{b}</Typography>
                    </Box>
                  ))}
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Paper sx={{ p: 6, mb: 10, borderRadius: 4 }}>
            <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{ mb: 6 }}>Trusted Partnerships & Certifications</Typography>
            <Grid container spacing={4}>
              {[
                { icon: BusinessCenter, title: 'AIIMS Partnership', subtitle: 'Clinical validation with AIIMS New Delhi', color: '#dbeafe', iconColor: '#2563eb' },
                { icon: EmojiEvents, title: 'ISO 27001', subtitle: 'Information security management', color: '#dcfce7', iconColor: '#16a34a' },
                { icon: Shield, title: 'SOC 2 Type II', subtitle: 'Security & availability audited', color: '#ede9fe', iconColor: '#7e22ce' },
                { icon: CheckCircle, title: 'MeitY Recognized', subtitle: 'Govt. of India recognized', color: '#ffedd5', iconColor: '#ea580c' }
              ].map((p, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ width: 80, height: 80, borderRadius: 4, bgcolor: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>
                      <p.icon sx={{ fontSize: 40, color: p.iconColor }} />
                    </Box>
                    <Typography fontWeight={600}>{p.title}</Typography>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary', mt: 0.5 }}>{p.subtitle}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
          <Paper sx={{ p: 6, borderRadius: 4 }}>
            <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{ mb: 6 }}>Medical Advisory Board</Typography>
            <Grid container spacing={4}>
              {[
                { name: 'Dr. Rajesh Malhotra', role: 'Chief of Orthopedics, AIIMS Delhi' },
                { name: 'Dr. Sunita Maheshwari', role: 'Senior Physician, PGI Chandigarh' },
                { name: 'Dr. Arun Kumar', role: 'Digital Health Expert, NIMHANS' }
              ].map((m, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Avatar sx={{ width: 96, height: 96, bgcolor: '#e5e7eb', mx: 'auto', mb: 2 }}>{m.name.charAt(0)}</Avatar>
                    <Typography fontWeight={600}>{m.name}</Typography>
                    <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 0.5, lineHeight: 1.4 }}>{m.role}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Divider sx={{ my: 6 }} />
            <Typography textAlign="center" sx={{ maxWidth: 900, mx: 'auto', fontSize: 14, color: 'text.secondary', lineHeight: 1.7 }}>
              Our advisory board ensures clinical accuracy, ethical standards and continuous alignment with national healthcare initiatives across India.
            </Typography>
          </Paper>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 8, backgroundColor: '#1f2937', color: 'white' }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ bgcolor: '#22D3EE', mr: 2 }}>
                  <MedicalServices />
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    ArogoAI
                  </Typography>
                  <Typography variant="caption" color="gray.400">
                    Healthcare Simplified
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="rgba(255,255,255,0.7)" sx={{ mb: 3 }}>
                Making healthcare accessible and affordable for everyone through AI-powered technology.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  <Facebook />
                </IconButton>
                <IconButton sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  <Twitter />
                </IconButton>
                <IconButton sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  <Instagram />
                </IconButton>
                <IconButton sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  <LinkedIn />
                </IconButton>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Grid container spacing={4}>
                <Grid item xs={6} sm={3}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    Product
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Features</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">How It Works</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Pricing</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">API</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    Company
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">About Us</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Careers</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Blog</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Contact</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    Support
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Help Center</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Community</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Status</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Security</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    Legal
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Privacy Policy</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Terms of Service</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">HIPAA Compliance</Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">Data Protection</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Box sx={{ 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            mt: 6, 
            pt: 4, 
            textAlign: 'center' 
          }}>
            <Typography variant="body2" color="rgba(255,255,255,0.7)">
              © 2025 ArogoAI. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default ModernLandingPage;