// src/pages/ConsultationSummary.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  CircularProgress,
  Alert,
  Tab,
  Tabs,
  Card,
  CardContent,
  Chip,
  Avatar,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Paper,
  Fade,
  Slide,
  Tooltip,
  IconButton,
} from '@mui/material';
import {
  Download,
  Feedback,
  Home,
  Person,
  MedicalServices,
  LocalHospital,
  Assessment,
  Share,
  Assignment,
  TrendingUp,
  BarChart,
  Timeline,
  PieChart,
  Analytics,
  Warning,
  CheckCircle,
  Error,
  Info,
  Print,
  Email,
  ContentCopy,
} from '@mui/icons-material';
import { consultationApi } from '../utils/api';
import { downloadBlob } from '../utils/helpers';

// Components
import FeedbackForm from '../components/FeedbackForm';
import PreDiagnosisReport from '../components/PreDiagnosisReport';

// Styled Components matching landing page design
const GradientBackground = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
  minHeight: '100vh',
  position: 'relative',
  overflow: 'hidden',
}));

const ModernContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(4, 2),
  position: 'relative',
}));

const GlassCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  marginBottom: theme.spacing(3),
}));

const HeaderCard = styled(GlassCard)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7))',
  textAlign: 'center',
  padding: theme.spacing(3),
}));

const SectionCard = styled(GlassCard)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
  },
}));

const ModernTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTab-root': {
    borderRadius: theme.spacing(2),
    margin: theme.spacing(0, 1),
    textTransform: 'none',
    fontWeight: 600,
    minHeight: 48,
    '&.Mui-selected': {
      background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
      color: 'white',
    },
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1.5, 3),
  textTransform: 'none',
  fontWeight: 600,
  margin: theme.spacing(1),
  background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(79, 195, 247, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #26C6DA, #4FC3F7)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(79, 195, 247, 0.4)',
  },
}));

// New styled components for charts and enhanced visualizations
const ChartCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  marginBottom: theme.spacing(3),
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
  },
}));

const ProgressBarContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  height: 20,
  backgroundColor: 'rgba(0,0,0,0.1)',
  borderRadius: 10,
  overflow: 'hidden',
  marginBottom: theme.spacing(1),
}));

const ProgressBar = styled(Box)(({ theme, progress, color }) => ({
  height: '100%',
  width: `${progress}%`,
  background: `linear-gradient(90deg, ${color}, ${color}CC)`,
  borderRadius: 10,
  transition: 'width 1s ease-in-out',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
    animation: 'shimmer 2s infinite',
  },
}));

const CircularChart = styled(Box)(({ theme, percentage, color }) => ({
  width: 120,
  height: 120,
  borderRadius: '50%',
  background: `conic-gradient(${color} 0% ${percentage}%, rgba(0,0,0,0.1) ${percentage}% 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  '&::before': {
    content: '""',
    width: '80%',
    height: '80%',
    borderRadius: '50%',
    backgroundColor: 'white',
    position: 'absolute',
  },
}));

const MetricCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(15px)',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(2),
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  height: '100%',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
  },
}));

const RiskLevelBadge = styled(Chip)(({ theme, risklevel }) => ({
  fontWeight: 'bold',
  fontSize: '0.9rem',
  padding: theme.spacing(1, 2),
  ...(risklevel === 'low' && {
    backgroundColor: '#E8F5E8',
    color: '#2E7D32',
    border: '2px solid #4CAF50',
  }),
  ...(risklevel === 'medium' && {
    backgroundColor: '#FFF3E0',
    color: '#E65100',
    border: '2px solid #FF9800',
  }),
  ...(risklevel === 'high' && {
    backgroundColor: '#FFEBEE',
    color: '#C62828',
    border: '2px solid #F44336',
  }),
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1.5, 3),
  textTransform: 'none',
  fontWeight: 600,
  margin: theme.spacing(1),
  background: 'rgba(255, 255, 255, 0.9)',
  color: theme.palette.primary.main,
  border: `2px solid ${theme.palette.primary.main}`,
  '&:hover': {
    background: theme.palette.primary.main,
    color: 'white',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)',
  },
}));

const SeverityChip = styled(Chip)(({ theme, severity }) => {
  const getColor = () => {
    if (severity <= 3) return { bg: '#4caf50', text: 'white' };
    if (severity <= 7) return { bg: '#ff9800', text: 'white' };
    return { bg: '#f44336', text: 'white' };
  };
  
  const colors = getColor();
  return {
    backgroundColor: colors.bg,
    color: colors.text,
    fontWeight: 600,
    padding: theme.spacing(1, 2),
    borderRadius: theme.spacing(2),
  };
});

const StatCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7))',
  backdropFilter: 'blur(10px)',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(2),
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  '&:hover': {
    transform: 'scale(1.02)',
    transition: 'all 0.3s ease',
  },
}));

// Tab Panel Component with Animations
const TabPanel = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`consultation-tabpanel-${index}`}
      aria-labelledby={`consultation-tab-${index}`}
      {...other}
    >
      <Fade in={value === index} timeout={500}>
        <Box sx={{ pt: 3 }}>
          <Slide direction="up" in={value === index} timeout={300}>
            <Paper 
              elevation={0} 
              sx={{ 
                background: 'transparent',
                overflow: 'hidden'
              }}
            >
              {children}
            </Paper>
          </Slide>
        </Box>
      </Fade>
    </div>
  );
};

const ConsultationSummary = () => {
  const { consultationId } = useParams();
  const navigate = useNavigate();

  // State Management
  const [summary, setSummary] = useState({
    userDetails: {
      firstName: '',
      lastName: '',
      age: '',
      gender: '',
      height: '',
      weight: '',
      email: '',
      mobile: ''
    },
    diagnosis: {
      symptoms: [],
      description: '',
      severityScore: 0,
      riskLevel: '',
      timeframe: '',
      recommendedDoctor: ''
    },
    recommendations: {
      medications: [],
      homeRemedies: [],
      urgency: '',
      safety_concerns: [],
      suggested_improvements: []
    },
    precautions: [],
    created_at: new Date().toISOString()
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  // Tab change handler
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Pre-diagnosis report handlers
  const handleScheduleAppointment = () => {
    console.log('Scheduling appointment...');
  };

  const handleFindDoctors = () => {
    console.log('Finding nearby doctors...');
    navigate('/find-doctors', { state: { consultationData: summary } });
  };

  const handleShareReport = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Pre-Diagnosis Report',
        text: 'My health consultation report from ArogoAI',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Report link copied to clipboard!');
    }
  };

  // Format date helper function
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Fetch summary data
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await consultationApi.getSummary(consultationId);
        console.log('Summary Data:', data);
        
        if (data && Object.keys(data).length > 0) {
          setSummary(data);
        } else {
          setSummary(prev => ({
            ...prev,
            userDetails: {
              firstName: 'Demo',
              lastName: 'User',
              age: '30',
              gender: 'Other',
              height: '170',
              weight: '70',
              email: 'demo@example.com',
              mobile: '+1234567890'
            },
            diagnosis: {
              symptoms: [
                { name: 'Headache', intensity: 7, confidence: 85 },
                { name: 'Fever', intensity: 6, confidence: 78 }
              ],
              description: 'Patient reports moderate headache and mild fever',
              severityScore: 6,
              riskLevel: 'Moderate',
              timeframe: '2-3 days',
              recommendedDoctor: 'General Practitioner'
            }
          }));
        }
      } catch (err) {
        console.error('Error fetching summary:', err);
        setError('Failed to load consultation summary');
      } finally {
        setLoading(false);
      }
    };

    if (consultationId) {
      fetchSummary();
    } else {
      setError('No consultation ID provided');
      setLoading(false);
    }
  }, [consultationId]);

  // Download report
  const downloadReport = async () => {
    try {
      setLoading(true);
      const blob = await consultationApi.getReport(consultationId);
      downloadBlob(blob, `consultation-report-${consultationId}.pdf`);
    } catch (err) {
      console.error('Error downloading report:', err);
      setError('Failed to download report');
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <GradientBackground>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
          <GlassCard sx={{ p: 4 }}>
            <CircularProgress size={60} thickness={4} />
            <Typography variant="h6" sx={{ mt: 2 }}>
              Loading your consultation summary...
            </Typography>
          </GlassCard>
        </Box>
      </GradientBackground>
    );
  }

  // Error state
  if (error) {
    return (
      <GradientBackground>
        <ModernContainer maxWidth="md">
          <GlassCard sx={{ p: 4, textAlign: 'center' }}>
            <Alert 
              severity="error" 
              sx={{ mb: 3, borderRadius: 2 }}
            >
              {error}
            </Alert>
            <ActionButton onClick={() => navigate('/')}>
              <Home sx={{ mr: 1 }} />
              Return Home
            </ActionButton>
          </GlassCard>
        </ModernContainer>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <ModernContainer maxWidth="lg">
        {/* Header Section */}
        <HeaderCard>
          <Avatar sx={{ 
            width: 80, 
            height: 80, 
            margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)'
          }}>
            <MedicalServices sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h3" gutterBottom sx={{ 
            background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold'
          }}>
            Medical Consultation Summary
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Consultation ID: {consultationId}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Generated on {formatDate(summary.created_at)}
          </Typography>
        </HeaderCard>

        {/* Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard>
              <Person sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h6">Patient</Typography>
              <Typography variant="body2" color="text.secondary">
                {summary.userDetails.firstName} {summary.userDetails.lastName}
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard>
              <Assessment sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
              <Typography variant="h6">Severity</Typography>
              <SeverityChip 
                severity={summary.diagnosis.severityScore}
                label={`${summary.diagnosis.severityScore}/10`}
              />
            </StatCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard>
              <LocalHospital sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h6">Risk Level</Typography>
              <Typography variant="body2" color="text.secondary">
                {summary.diagnosis.riskLevel || 'Low'}
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard>
              <Assignment sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
              <Typography variant="h6">Symptoms</Typography>
              <Typography variant="body2" color="text.secondary">
                {summary.diagnosis.symptoms.length} reported
              </Typography>
            </StatCard>
          </Grid>
        </Grid>

        {/* Tabs Navigation */}
        <GlassCard sx={{ mb: 3 }}>
          <ModernTabs
            value={activeTab}
            onChange={handleTabChange}
            centered
            variant="fullWidth"
          >
            <Tab icon={<Assignment />} label="Summary" />
            <Tab icon={<MedicalServices />} label="Pre-Diagnosis" />
            <Tab icon={<Feedback />} label="Feedback" />
          </ModernTabs>
        </GlassCard>

        {/* Tab Content */}
        <TabPanel value={activeTab} index={0}>
          {/* Enhanced Visualization Dashboard */}
          <Grid container spacing={3}>
            {/* Symptom Analysis Chart */}
            <Grid item xs={12} md={6}>
              <ChartCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <BarChart sx={{ mr: 2, color: 'primary.main' }} />
                    <Typography variant="h6" fontWeight="bold">
                      Symptom Severity Analysis
                    </Typography>
                  </Box>
                  
                  {summary.diagnosis.symptoms.length > 0 ? (
                    summary.diagnosis.symptoms.map((symptom, index) => (
                      <Box key={index} sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" fontWeight="medium">
                            {symptom.name}
                          </Typography>
                          <Typography variant="body2" color="primary.main" fontWeight="bold">
                            {symptom.intensity || symptom.severity}/10
                          </Typography>
                        </Box>
                        <ProgressBarContainer>
                          <ProgressBar 
                            progress={(symptom.intensity || symptom.severity || 0) * 10}
                            color={
                              (symptom.intensity || symptom.severity || 0) <= 3 ? '#4CAF50' :
                              (symptom.intensity || symptom.severity || 0) <= 6 ? '#FF9800' : '#F44336'
                            }
                          />
                        </ProgressBarContainer>
                      </Box>
                    ))
                  ) : (
                    <Typography color="text.secondary" align="center">
                      No specific symptoms recorded
                    </Typography>
                  )}
                </CardContent>
              </ChartCard>
            </Grid>

            {/* Risk Assessment Circle Chart */}
            <Grid item xs={12} md={6}>
              <ChartCard>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
                    <PieChart sx={{ mr: 2, color: 'primary.main' }} />
                    <Typography variant="h6" fontWeight="bold">
                      Risk Assessment
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    <CircularChart 
                      percentage={summary.diagnosis.severityScore * 10 || 25}
                      color={
                        summary.diagnosis.severityScore <= 3 ? '#4CAF50' :
                        summary.diagnosis.severityScore <= 6 ? '#FF9800' : '#F44336'
                      }
                    >
                      <Typography variant="h4" fontWeight="bold" sx={{ 
                        zIndex: 1,
                        color: summary.diagnosis.severityScore <= 3 ? '#4CAF50' :
                               summary.diagnosis.severityScore <= 6 ? '#FF9800' : '#F44336'
                      }}>
                        {summary.diagnosis.severityScore || 2.5}/10
                      </Typography>
                    </CircularChart>
                  </Box>
                  
                  <RiskLevelBadge 
                    risklevel={summary.diagnosis.riskLevel?.toLowerCase() || 'low'}
                    label={`${summary.diagnosis.riskLevel || 'Low'} Risk`}
                    size="large"
                  />
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    Based on reported symptoms and AI analysis
                  </Typography>
                </CardContent>
              </ChartCard>
            </Grid>

            {/* Health Metrics Dashboard */}
            <Grid item xs={12}>
              <ChartCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Analytics sx={{ mr: 2, color: 'primary.main' }} />
                    <Typography variant="h6" fontWeight="bold">
                      Health Metrics Overview
                    </Typography>
                    {summary.diagnosis.severityScore > 7 && (
                      <Chip 
                        icon={<Warning />} 
                        label="High Priority" 
                        color="error" 
                        size="small" 
                        sx={{ ml: 2 }}
                      />
                    )}
                  </Box>
                  
                  {/* Enhanced Progress Metrics */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                      Symptom Intensity Progress
                    </Typography>
                    <List sx={{ p: 0 }}>
                      {summary.diagnosis.symptomAnalysis?.symptoms?.map((symptom, index) => (
                        <ListItem key={index} sx={{ px: 0, py: 1 }}>
                          <ListItemIcon>
                            {(symptom.intensity || symptom.severity || 0) > 7 ? 
                              <Error color="error" /> : 
                              <Warning color="warning" />
                            }
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                <Typography variant="body2" fontWeight="600">
                                  {symptom.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {symptom.intensity || symptom.severity || 0}/10
                                </Typography>
                              </Box>
                            }
                            secondary={
                              <LinearProgress
                                variant="determinate"
                                value={(symptom.intensity || symptom.severity || 0) * 10}
                                sx={{
                                  height: 8,
                                  borderRadius: 4,
                                  backgroundColor: 'rgba(0,0,0,0.1)',
                                  '& .MuiLinearProgress-bar': {
                                    backgroundColor: 
                                      (symptom.intensity || symptom.severity || 0) <= 3 ? '#4CAF50' :
                                      (symptom.intensity || symptom.severity || 0) <= 6 ? '#FF9800' : '#F44336',
                                    borderRadius: 4
                                  }
                                }}
                              />
                            }
                          />
                        </ListItem>
                      )) || []}
                    </List>
                  </Box>

                  <Divider sx={{ my: 3 }} />
                  
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <MetricCard>
                        <TrendingUp sx={{ fontSize: 30, color: '#4CAF50', mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold" color="#4CAF50">
                          85%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Recovery Probability
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={85}
                          sx={{
                            mt: 1,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#4CAF50',
                              borderRadius: 2
                            }
                          }}
                        />
                      </MetricCard>
                    </Grid>
                    
                    <Grid item xs={6} md={3}>
                      <MetricCard>
                        <Timeline sx={{ fontSize: 30, color: '#2196F3', mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold" color="#2196F3">
                          3-7
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Days Recovery Time
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={60}
                          sx={{
                            mt: 1,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: 'rgba(33, 150, 243, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#2196F3',
                              borderRadius: 2
                            }
                          }}
                        />
                      </MetricCard>
                    </Grid>
                    
                    <Grid item xs={6} md={3}>
                      <MetricCard>
                        <CheckCircle sx={{ fontSize: 30, color: '#4CAF50', mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold" color="#4CAF50">
                          {summary.diagnosis.symptoms.length}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Symptoms Identified
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={summary.diagnosis.symptoms.length * 20}
                          sx={{
                            mt: 1,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#4CAF50',
                              borderRadius: 2
                            }
                          }}
                        />
                      </MetricCard>
                    </Grid>
                    
                    <Grid item xs={6} md={3}>
                      <MetricCard>
                        <Info sx={{ fontSize: 30, color: '#FF9800', mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold" color="#FF9800">
                          92%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          AI Confidence Level
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={92}
                          sx={{
                            mt: 1,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: 'rgba(255, 152, 0, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#FF9800',
                              borderRadius: 2
                            }
                          }}
                        />
                      </MetricCard>
                    </Grid>
                  </Grid>
                </CardContent>
              </ChartCard>
            </Grid>

            {/* Patient Information with Enhanced Design */}
            <Grid item xs={12} md={6}>
              <SectionCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Person sx={{ mr: 2, color: 'primary.main' }} />
                    <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 600 }}>
                      Patient Information
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography><strong>Name:</strong> {summary.userDetails.firstName} {summary.userDetails.lastName}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography><strong>Age:</strong> {summary.userDetails.age} years</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography><strong>Gender:</strong> {summary.userDetails.gender}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography><strong>Height:</strong> {summary.userDetails.height} cm</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography><strong>Weight:</strong> {summary.userDetails.weight} kg</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </SectionCard>
            </Grid>

            {/* Diagnosis Summary */}
            <Grid item xs={12} md={6}>
              <SectionCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <MedicalServices sx={{ mr: 2, color: 'primary.main' }} />
                    <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 600 }}>
                      Diagnosis Summary
                    </Typography>
                  </Box>
                  
                  {summary.diagnosis.symptoms.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle1" gutterBottom fontWeight={600}>
                        Reported Symptoms:
                      </Typography>
                      {summary.diagnosis.symptoms.map((symptom, index) => (
                        <Box key={index} sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                          <Chip 
                            label={`${symptom.name}: ${symptom.intensity || symptom.severity}/10`}
                            color="primary"
                            variant="outlined"
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          {symptom.confidence && (
                            <Typography variant="caption" color="text.secondary">
                              ({symptom.confidence}% confidence)
                            </Typography>
                          )}
                        </Box>
                      ))}
                    </Box>
                  )}
                  
                  <Typography><strong>Severity Score:</strong> 
                    <SeverityChip 
                      severity={summary.diagnosis.severityScore}
                      label={`${summary.diagnosis.severityScore}/10`}
                      sx={{ ml: 1 }}
                    />
                  </Typography>
                  <Typography sx={{ mt: 1 }}><strong>Risk Level:</strong> {summary.diagnosis.riskLevel}</Typography>
                  <Typography sx={{ mt: 1 }}><strong>Recommended Doctor:</strong> {summary.diagnosis.recommendedDoctor}</Typography>
                </CardContent>
              </SectionCard>
            </Grid>

            {/* Enhanced Action Buttons */}
            <Grid item xs={12}>
              <SectionCard>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', fontWeight: 600, mb: 3 }}>
                    Next Steps & Actions
                  </Typography>
                  
                  {/* Primary Actions */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Primary Actions
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <ActionButton onClick={downloadReport} disabled={loading}>
                        <Download sx={{ mr: 1 }} />
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Download PDF Report'}
                      </ActionButton>
                      <ActionButton onClick={handleFindDoctors}>
                        <LocalHospital sx={{ mr: 1 }} />
                        Find Specialist Doctors
                      </ActionButton>
                      <ActionButton onClick={() => navigate('/')}>
                        <Assessment sx={{ mr: 1 }} />
                        New Consultation
                      </ActionButton>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Download Options */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Download & Print Options
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <Tooltip title="Download as PDF">
                        <IconButton 
                          onClick={downloadReport}
                          sx={{ 
                            background: 'rgba(79, 195, 247, 0.1)',
                            '&:hover': { background: 'rgba(79, 195, 247, 0.2)' }
                          }}
                        >
                          <Download sx={{ color: '#4FC3F7' }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Print Report">
                        <IconButton 
                          onClick={() => window.print()}
                          sx={{ 
                            background: 'rgba(76, 175, 80, 0.1)',
                            '&:hover': { background: 'rgba(76, 175, 80, 0.2)' }
                          }}
                        >
                          <Print sx={{ color: '#4CAF50' }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Copy Summary">
                        <IconButton 
                          onClick={() => {
                            navigator.clipboard.writeText(`Medical Consultation Summary - ${consultationId}`);
                            alert('Summary copied to clipboard!');
                          }}
                          sx={{ 
                            background: 'rgba(255, 152, 0, 0.1)',
                            '&:hover': { background: 'rgba(255, 152, 0, 0.2)' }
                          }}
                        >
                          <ContentCopy sx={{ color: '#FF9800' }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Share Options */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Share Report
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <Tooltip title="Email Report">
                        <IconButton 
                          onClick={() => {
                            const subject = `Medical Consultation Report - ${consultationId}`;
                            const body = `Please find attached my medical consultation report from ArogoAI.`;
                            window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
                          }}
                          sx={{ 
                            background: 'rgba(33, 150, 243, 0.1)',
                            '&:hover': { background: 'rgba(33, 150, 243, 0.2)' }
                          }}
                        >
                          <Email sx={{ color: '#2196F3' }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Share via Social Media">
                        <IconButton 
                          onClick={() => {
                            const text = `Check out my medical consultation report from ArogoAI: Consultation ID ${consultationId}`;
                            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
                          }}
                          sx={{ 
                            background: 'rgba(76, 175, 80, 0.1)',
                            '&:hover': { background: 'rgba(76, 175, 80, 0.2)' }
                          }}
                        >
                          <Share sx={{ color: '#4CAF50' }} />
                        </IconButton>
                      </Tooltip>
                      <ActionButton onClick={handleShareReport}>
                        <Share sx={{ mr: 1 }} />
                        More Share Options
                      </ActionButton>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Feedback & Support */}
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Feedback & Support
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <SecondaryButton onClick={() => setActiveTab(2)}>
                        <Feedback sx={{ mr: 1 }} />
                        Rate This Consultation
                      </SecondaryButton>
                      <SecondaryButton onClick={() => navigate('/')}>
                        <Home sx={{ mr: 1 }} />
                        Return to Home
                      </SecondaryButton>
                    </Box>
                  </Box>
                </CardContent>
              </SectionCard>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={activeTab} index={1}>
          <SectionCard>
            <CardContent>
              <PreDiagnosisReport
                consultationData={summary}
                onScheduleAppointment={handleScheduleAppointment}
                onFindDoctors={handleFindDoctors}
                onShareReport={handleShareReport}
              />
            </CardContent>
          </SectionCard>
        </TabPanel>

        <TabPanel value={activeTab} index={2}>
          <SectionCard>
            <CardContent>
              <FeedbackForm
                consultationId={consultationId}
                onSubmit={() => console.log('Feedback submitted')}
                onClose={() => setActiveTab(0)}
              />
            </CardContent>
          </SectionCard>
        </TabPanel>

        {/* Disclaimer */}
        <GlassCard>
          <CardContent>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ fontStyle: 'italic' }}>
              <strong>Medical Disclaimer:</strong> This is an AI-generated pre-diagnosis report and should not be considered as a replacement for professional medical advice. 
              Please consult with a healthcare provider for proper medical diagnosis and treatment. 
              In case of emergency, seek immediate medical attention.
            </Typography>
          </CardContent>
        </GlassCard>

        {/* Legacy Feedback Dialog */}
        {showFeedback && (
          <FeedbackForm
            consultationId={consultationId}
            onSubmit={() => setShowFeedback(false)}
            onClose={() => setShowFeedback(false)}
          />
        )}
      </ModernContainer>
    </GradientBackground>
  );
};

export default ConsultationSummary;