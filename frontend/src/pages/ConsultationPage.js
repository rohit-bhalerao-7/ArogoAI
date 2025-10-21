// src/pages/ConsultationPage.js - Modern, Clean Medical Chat Interface
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Avatar,
  Chip,
  Card,
  LinearProgress,
} from '@mui/material';
import {
  MedicalServices,
  ExitToApp,
  Security,
  Verified,
  ArrowBack,
} from '@mui/icons-material';
import ChatInterface from '../components/ChatInterface';
import axios from 'axios';

// Modern Medical Chat Interface Styles
const AppContainer = styled(Box)(({ theme }) => ({
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
  overflow: 'hidden',
}));

// Clean, modern header
const HeaderSection = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
  padding: theme.spacing(2, 3),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  zIndex: 10,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1.5, 2),
    flexDirection: 'column',
    gap: theme.spacing(1),
  },
}));

const DoctorInfo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  [theme.breakpoints.down('sm')]: {
    gap: theme.spacing(1),
  },
}));

const DoctorAvatar = styled(Avatar)(({ theme }) => ({
  width: 48,
  height: 48,
  background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
  border: '2px solid rgba(255, 255, 255, 0.8)',
  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
  [theme.breakpoints.down('sm')]: {
    width: 40,
    height: 40,
  },
}));

const StatusIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(0.5, 1.5),
  background: 'rgba(34, 197, 94, 0.1)',
  borderRadius: theme.spacing(3),
  border: '1px solid rgba(34, 197, 94, 0.2)',
}));

// Main chat area
const ChatContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  background: '#ffffff',
  position: 'relative',
}));

const LoadingScreen = styled(Box)(({ theme }) => ({
  height: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
  padding: theme.spacing(2),
}));

const LoadingCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(6),
  textAlign: 'center',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  maxWidth: 400,
  width: '100%',
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  [theme.breakpoints.down('md')]: {
    width: '100%',
    justifyContent: 'space-between',
  },
}));

const ConsultationPage = () => {
  const { consultationId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [consultation, setConsultation] = useState(null);
  const [sessionStart] = useState(new Date());

  useEffect(() => {
    const fetchConsultation = async () => {
      try {
        console.log('Fetching consultation:', consultationId);
        
        // For new consultations (with consultation_ prefix), create a mock consultation object
        if (consultationId.startsWith('consultation_')) {
          console.log('Creating new consultation session');
          setConsultation({
            id: consultationId,
            status: 'active',
            created_at: new Date().toISOString(),
            patient_id: 'anonymous',
            doctor: {
              name: 'Dr. AROGO',
              specialization: 'AI Health Assistant',
              avatar: null,
            },
            consultation_notes: '',
            symptoms: [],
            diagnosis: null,
          });
          setLoading(false);
          return;
        }

        // Try to fetch existing consultation
        const response = await axios.get(
          `http://localhost:8000/api/consultation/${consultationId}`,
          { timeout: 5000 }
        );
        
        if (response.data) {
          setConsultation(response.data);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error fetching consultation:', err);
        // Create default consultation for demo
        setConsultation({
          id: consultationId,
          status: 'active',
          created_at: new Date().toISOString(),
          patient_id: 'anonymous',
          doctor: {
            name: 'Dr. AROGO',
            specialization: 'AI Health Assistant',
            avatar: null,
          },
        });
        setLoading(false);
      }
    };

    fetchConsultation();
  }, [consultationId]);

  const handleEndConsultation = async () => {
    try {
      // Try to end consultation via backend API
      await axios.get(
        `http://localhost:8000/api/consultation/summary/${consultationId}`,
        { timeout: 3000 }
      );
      navigate(`/consultation/summary/${consultationId}`);
    } catch (err) {
      console.error('Backend unavailable, proceeding to summary anyway:', err);
      // If backend is unavailable, still go to summary page
      navigate(`/consultation/summary/${consultationId}`);
    }
  };

  const getSessionDuration = () => {
    const now = new Date();
    const duration = Math.floor((now - sessionStart) / 1000 / 60);
    if (duration === 0) {
      const seconds = Math.floor((now - sessionStart) / 1000);
      return `${seconds}s`;
    }
    return `${duration}m`;
  };

  if (loading) {
    return (
      <LoadingScreen>
        <LoadingCard>
          <DoctorAvatar sx={{ width: 80, height: 80, mx: 'auto', mb: 3 }}>
            <MedicalServices sx={{ fontSize: 40 }} />
          </DoctorAvatar>
          <Typography variant="h5" fontWeight="600" gutterBottom>
            Preparing Your Consultation
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Connecting you with Dr. AROGO
          </Typography>
          <CircularProgress size={40} sx={{ color: '#4F46E5' }} />
          <LinearProgress 
            sx={{ 
              mt: 3, 
              borderRadius: 2,
              height: 6,
              backgroundColor: 'rgba(79, 70, 229, 0.1)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#4F46E5',
                borderRadius: 2,
              }
            }} 
          />
        </LoadingCard>
      </LoadingScreen>
    );
  }

  if (error) {
    return (
      <LoadingScreen>
        <LoadingCard sx={{ textAlign: 'center' }}>
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
          <Button
            variant="contained"
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            sx={{ 
              borderRadius: 3,
              px: 4,
              py: 1.5,
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              boxShadow: '0 8px 24px rgba(79, 70, 229, 0.3)',
            }}
          >
            Return Home
          </Button>
        </LoadingCard>
      </LoadingScreen>
    );
  }

  return (
    <AppContainer>
      {/* Modern Header */}
      <HeaderSection>
        <DoctorInfo>
          <DoctorAvatar>
            <MedicalServices sx={{ fontSize: 24 }} />
          </DoctorAvatar>
          <Box>
            <Typography variant="h6" fontWeight="600" sx={{ lineHeight: 1.2 }}>
              {consultation?.doctor?.name || 'Dr. AROGO'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
              {consultation?.doctor?.specialization || 'AI Health Assistant'}
            </Typography>
          </Box>
          <Chip 
            icon={<Verified sx={{ fontSize: 16 }} />} 
            label="Verified" 
            color="success" 
            variant="outlined"
            size="small"
            sx={{ fontWeight: 500 }}
          />
        </DoctorInfo>
        
        <ActionButtons>
          <StatusIndicator>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#22c55e',
                animation: 'pulse 2s infinite',
                '@keyframes pulse': {
                  '0%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                  '100%': { opacity: 1 },
                },
              }}
            />
            <Typography variant="caption" fontWeight="500" color="success.main">
              {getSessionDuration()}
            </Typography>
          </StatusIndicator>
          
          <Chip 
            icon={<Security sx={{ fontSize: 16 }} />} 
            label="Encrypted" 
            variant="outlined"
            size="small"
            sx={{ fontWeight: 500 }}
          />
          
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            size="small"
            sx={{ 
              borderRadius: 2,
              borderColor: 'rgba(148, 163, 184, 0.3)',
              color: 'text.secondary',
              '&:hover': {
                borderColor: 'rgba(148, 163, 184, 0.5)',
                background: 'rgba(148, 163, 184, 0.05)',
              },
            }}
          >
            Back
          </Button>
          
          <Button
            variant="contained"
            startIcon={<ExitToApp />}
            onClick={handleEndConsultation}
            size="small"
            sx={{ 
              borderRadius: 2,
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              '&:hover': {
                background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
              },
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
            }}
          >
            End Session
          </Button>
        </ActionButtons>
      </HeaderSection>

      {/* Chat Interface */}
      <ChatContainer>
        <ChatInterface
          consultationId={consultationId}
          onError={(error) => setError(error)}
        />
      </ChatContainer>
    </AppContainer>
  );
};

export default ConsultationPage;