// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Button, 
  Paper,
  Avatar,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Badge,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  MedicalServices,
  Psychology,
  LocalHospital,
  Schedule,
  TrendingUp,
  Notifications,
  Assessment,
  PersonPin,
  PlayArrow,
  AccessTime,
  LocationOn,
  Star,
  HealthAndSafety,
  Favorite,
  WaterDrop,
  DirectionsRun,
  Restaurant,
  Bedtime,
  ArrowForward,
  Phone,
  VideoCall,
  Chat,
} from '@mui/icons-material';

// Styled Components for Modern Dashboard
const GradientBackground = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
  minHeight: '100vh',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
}));

const ModernContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(4, 2),
  position: 'relative',
  minHeight: '100vh',
}));

const WelcomeCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  marginBottom: theme.spacing(4),
  overflow: 'visible',
}));

const ActionCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(15px)',
  borderRadius: theme.spacing(2.5),
  padding: theme.spacing(0),
  transition: 'all 0.3s ease-in-out',
  cursor: 'pointer',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
    background: 'rgba(255, 255, 255, 0.95)',
  },
}));

const HealthTipCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(10px)',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(2.5),
  marginBottom: theme.spacing(2),
  border: '1px solid rgba(255, 255, 255, 0.2)',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateX(8px)',
    background: 'rgba(255, 255, 255, 0.9)',
  },
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
  backdropFilter: 'blur(15px)',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(2),
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  height: '100%',
}));

const QuickActionButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  padding: theme.spacing(1.5, 3),
  textTransform: 'none',
  fontWeight: 600,
  background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
  color: 'white',
  boxShadow: '0 8px 24px rgba(79, 195, 247, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #26C6DA, #4FC3F7)',
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 28px rgba(79, 195, 247, 0.4)',
  },
}));

const HomePage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartConsultation = () => {
    const newConsultationId = 'consultation_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    navigate(`/consultation/${newConsultationId}`);
  };

  const quickActions = [
    {
      title: 'Start AI Consultation',
      subtitle: 'Get instant medical pre-diagnosis',
      icon: <Psychology sx={{ fontSize: 35 }} />,
      color: '#4FC3F7',
      action: handleStartConsultation,
      highlight: true
    },
    {
      title: 'Find Doctors',
      subtitle: 'Search nearby healthcare providers',
      icon: <PersonPin sx={{ fontSize: 35 }} />,
      color: '#26C6DA',
      action: () => navigate('/find-doctors')
    },
    {
      title: 'Emergency Contact',
      subtitle: '24/7 emergency helpline',
      icon: <Phone sx={{ fontSize: 35 }} />,
      color: '#F44336',
      action: () => window.open('tel:1800-123-4567')
    },
    {
      title: 'Health Records',
      subtitle: 'View your consultation history',
      icon: <Assessment sx={{ fontSize: 35 }} />,
      color: '#4CAF50',
      action: () => navigate('/consultations')
    }
  ];

  const healthTips = [
    {
      title: 'Stay Hydrated',
      tip: 'Drink at least 8-10 glasses of water daily',
      icon: <WaterDrop sx={{ color: '#2196F3' }} />,
      progress: 75,
      hasGuide: true
    },
    {
      title: 'Regular Exercise',
      tip: '30 minutes of physical activity daily',
      icon: <DirectionsRun sx={{ color: '#4CAF50' }} />,
      progress: 60,
      hasGuide: true
    },
    {
      title: 'Balanced Diet',
      tip: 'Include fruits and vegetables in every meal',
      icon: <Restaurant sx={{ color: '#FF9800' }} />,
      progress: 85,
      hasGuide: false
    },
    {
      title: 'Adequate Sleep',
      tip: '7-8 hours of quality sleep every night',
      icon: <Bedtime sx={{ color: '#9C27B0' }} />,
      progress: 70,
      hasGuide: true
    }
  ];

  const recentActivity = [
    { type: 'consultation', title: 'AI Consultation completed', time: '2 hours ago', status: 'completed', hasVideo: true },
    { type: 'appointment', title: 'Dr. Sarah Johnson appointment', time: 'Tomorrow 10:00 AM', status: 'upcoming', location: 'City Hospital', rating: 4.8 },
    { type: 'report', title: 'Lab results available', time: '1 day ago', status: 'new', trending: 'up' }
  ];

  return (
    <GradientBackground>
      <ModernContainer maxWidth="xl">
        {/* Welcome Header */}
        <Fade in timeout={800}>
          <WelcomeCard>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item>
                  <Avatar sx={{ 
                    width: isMobile ? 60 : 80, 
                    height: isMobile ? 60 : 80, 
                    background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
                  }}>
                    <MedicalServices sx={{ fontSize: isMobile ? 30 : 40 }} />
                  </Avatar>
                </Grid>
                <Grid item xs>
                  <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
                    background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    Welcome to ArogoAI
                  </Typography>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Your AI-Powered Healthcare Companion
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {currentTime.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })} • {currentTime.toLocaleTimeString('en-US', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </Typography>
                </Grid>
                <Grid item>
                  <Badge badgeContent={3} color="error">
                    <IconButton sx={{ 
                      backgroundColor: 'rgba(79, 195, 247, 0.1)',
                      '&:hover': { backgroundColor: 'rgba(79, 195, 247, 0.2)' }
                    }}>
                      <Notifications sx={{ color: '#4FC3F7' }} />
                    </IconButton>
                  </Badge>
                </Grid>
              </Grid>
            </CardContent>
          </WelcomeCard>
        </Fade>

        <Grid container spacing={isMobile ? 2 : 4}>
          {/* Quick Actions */}
          <Grid item xs={12} lg={isMobile ? 12 : 8}>
            <Slide in direction="up" style={{ transitionDelay: '200ms' }}>
              <Box>
                <Typography variant="h5" fontWeight="bold" sx={{ color: 'white', mb: 3 }}>
                  Quick Actions
                </Typography>
                <Grid container spacing={3}>
                  {quickActions.map((action, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <ActionCard onClick={action.action}>
                        <CardContent sx={{ p: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <Avatar sx={{ 
                              backgroundColor: `${action.color}20`,
                              color: action.color,
                              mr: 2,
                              width: 56,
                              height: 56
                            }}>
                              {action.icon}
                            </Avatar>
                            {action.highlight && (
                              <Chip 
                                label="Recommended" 
                                color="primary" 
                                size="small"
                                sx={{ ml: 'auto' }}
                              />
                            )}
                          </Box>
                          <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {action.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {action.subtitle}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography variant="caption" sx={{ color: action.color }}>
                              Click to proceed
                            </Typography>
                            <ArrowForward sx={{ color: action.color, fontSize: 20 }} />
                          </Box>
                        </CardContent>
                      </ActionCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Slide>
          </Grid>

          {/* Health Stats & Tips */}
          <Grid item xs={12} lg={isMobile ? 12 : 4}>
            <Slide in direction={isMobile ? "up" : "left"} style={{ transitionDelay: '400ms' }}>
              <Box>
                <Typography variant="h5" fontWeight="bold" sx={{ color: 'white', mb: 3 }}>
                  Health Dashboard
                </Typography>
                
                {/* Health Stats */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <StatsCard>
                      <HealthAndSafety sx={{ fontSize: 30, color: '#4CAF50', mb: 1 }} />
                      <Typography variant="h4" fontWeight="bold" color="#4CAF50">
                        98%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Health Score
                      </Typography>
                    </StatsCard>
                  </Grid>
                  <Grid item xs={6}>
                    <StatsCard>
                      <Favorite sx={{ fontSize: 30, color: '#F44336', mb: 1 }} />
                      <Typography variant="h4" fontWeight="bold" color="#F44336">
                        72
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Heart Rate
                      </Typography>
                    </StatsCard>
                  </Grid>
                </Grid>

                {/* Daily Health Tips */}
                <Typography variant="h6" fontWeight="bold" sx={{ color: 'white', mb: 2 }}>
                  Daily Health Tips
                </Typography>
                
                {healthTips.map((tip, index) => (
                  <HealthTipCard key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      {tip.icon}
                      <Typography variant="subtitle2" fontWeight="bold" sx={{ ml: 1, flex: 1 }}>
                        {tip.title}
                      </Typography>
                      {tip.hasGuide && (
                        <IconButton size="small" sx={{ color: '#4FC3F7', mr: 1 }}>
                          <PlayArrow sx={{ fontSize: 16 }} />
                        </IconButton>
                      )}
                      <Typography variant="caption" color="text.secondary">
                        {tip.progress}%
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {tip.tip}
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={tip.progress} 
                      sx={{ 
                        height: 6, 
                        borderRadius: 3,
                        backgroundColor: 'rgba(0,0,0,0.1)'
                      }}
                    />
                  </HealthTipCard>
                ))}
              </Box>
            </Slide>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12}>
            <Slide in direction="up" style={{ transitionDelay: '600ms' }}>
              <Card sx={{ 
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(15px)',
                borderRadius: 3,
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}>
                <CardContent>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Recent Activity
                  </Typography>
                  <List>
                    {recentActivity.map((activity, index) => (
                      <React.Fragment key={index}>
                        <ListItem sx={{ px: 0 }}>
                          <ListItemIcon>
                            {activity.type === 'consultation' && <Psychology sx={{ color: '#4FC3F7' }} />}
                            {activity.type === 'appointment' && <Schedule sx={{ color: '#FF9800' }} />}
                            {activity.type === 'report' && <Assessment sx={{ color: '#4CAF50' }} />}
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="body1">{activity.title}</Typography>
                                {activity.hasVideo && <VideoCall sx={{ fontSize: 16, color: '#4FC3F7' }} />}
                                {activity.rating && (
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Star sx={{ fontSize: 14, color: '#FFA726' }} />
                                    <Typography variant="caption">{activity.rating}</Typography>
                                  </Box>
                                )}
                                {activity.trending && <TrendingUp sx={{ fontSize: 16, color: '#4CAF50' }} />}
                              </Box>
                            }
                            secondary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <AccessTime sx={{ fontSize: 14 }} />
                                <Typography variant="caption">{activity.time}</Typography>
                                {activity.location && (
                                  <>
                                    <LocationOn sx={{ fontSize: 14, ml: 1 }} />
                                    <Typography variant="caption">{activity.location}</Typography>
                                  </>
                                )}
                              </Box>
                            }
                          />
                          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                            <Chip 
                              label={activity.status} 
                              size="small"
                              color={
                                activity.status === 'completed' ? 'success' :
                                activity.status === 'upcoming' ? 'warning' : 'info'
                              }
                            />
                            {activity.type === 'appointment' && (
                              <IconButton size="small" sx={{ color: '#4FC3F7' }}>
                                <Chat sx={{ fontSize: 16 }} />
                              </IconButton>
                            )}
                          </Box>
                        </ListItem>
                        {index < recentActivity.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Slide>
          </Grid>
        </Grid>

        {/* Emergency Banner */}
        <Fade in style={{ transitionDelay: '800ms' }}>
          <Card sx={{ 
            mt: 4,
            background: 'linear-gradient(135deg, #F44336, #D32F2F)',
            color: 'white',
            borderRadius: 3,
          }}>
            <CardContent sx={{ py: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocalHospital sx={{ mr: 2, fontSize: 30 }} />
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Emergency? Call Now
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      24/7 Emergency Helpline: 1800-123-4567
                    </Typography>
                  </Box>
                </Box>
                <QuickActionButton
                  variant="contained"
                  startIcon={<Phone />}
                  onClick={() => window.open('tel:1800-123-4567')}
                  sx={{ 
                    background: 'rgba(255,255,255,0.2)',
                    '&:hover': { background: 'rgba(255,255,255,0.3)' }
                  }}
                >
                  Call Now
                </QuickActionButton>
              </Box>
            </CardContent>
          </Card>
        </Fade>
      </ModernContainer>
    </GradientBackground>
  );
};

export default HomePage;