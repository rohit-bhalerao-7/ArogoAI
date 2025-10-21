// src/App.js
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import axios from 'axios';

// Components
import Header from './components/Header';
import Loader from './components/Loader';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy loaded components
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ModernLandingPage = lazy(() => import('./pages/ModernLandingPage_Lovable'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ConsultationPage = lazy(() => import('./pages/ConsultationPage'));
const ConsultationSummary = lazy(() => import('./pages/ConsultationSummary'));
const FindDoctors = lazy(() => import('./pages/FindDoctors'));

// Styled components
const MainContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: 'transparent', // Let individual pages handle their backgrounds
}));

const ContentContainer = styled(Container)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

// Loading states
const loadingStates = {
  home: 'Loading Arogo Telemedicine...',
  details: 'Preparing consultation form...',
  consultation: 'Setting up secure connection...',
  summary: 'Loading consultation summary...'
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkConsultation = async () => {
      try {
        const consultationId = localStorage.getItem('consultationId');
        
        if (!consultationId) {
          console.log('No consultation ID found, redirecting to home');
          navigate('/', { replace: true });
          return;
        }

        // For new consultations, allow immediate access without backend verification
        // The WebSocket connection will handle consultation creation
        if (consultationId.startsWith('consultation_')) {
          console.log('New consultation detected, allowing access');
          setIsChecking(false);
          return;
        }

        // Try to verify with backend, but don't block if it fails
        try {
          const response = await axios.get(
            `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/api/consultation/status/${consultationId}`,
            { timeout: 3000 } // 3 second timeout
          );

          if (response.data.status !== 'active') {
            console.log('Consultation is not active, redirecting to home');
            localStorage.removeItem('consultationId');
            navigate('/', { replace: true });
            return;
          }
        } catch (apiError) {
          // If API call fails, still allow access (backend might be down)
          console.warn('Could not verify consultation status, allowing access anyway:', apiError.message);
        }

        setIsChecking(false);
      } catch (error) {
        console.error('Error verifying consultation:', error);
        // Always allow access on error - let the chat page handle backend connectivity
        setIsChecking(false);
      }
    };

    checkConsultation();
  }, [navigate]);

  if (isChecking) {
    return <Loader message="Verifying consultation..." />;
  }

  return children;
};

// Main App Component
const App = () => {
  // Handle global errors
  const handleError = (error) => {
    console.error('Global error:', error);
    // You could add global error handling here
  };

  return (
    <Router>
      <MainContainer>
        <ErrorBoundary onError={handleError}>
          <Routes>
            {/* Landing Page */}
            <Route 
              path="/" 
              element={
                <Suspense fallback={<Loader message="Loading ArogoAI..." />}>
                  <ModernLandingPage />
                </Suspense>
              } 
            />

            {/* Old Landing Page (backup) */}
            <Route 
              path="/old" 
              element={
                <Suspense fallback={<Loader message="Loading ArogoAI..." />}>
                  <LandingPage />
                </Suspense>
              } 
            />

            {/* Home Page (Previous) */}
            <Route 
              path="/home" 
              element={
                <>
                  <Header />
                  <ContentContainer maxWidth="lg">
                    <Suspense fallback={<Loader message={loadingStates.home} />}>
                      <HomePage />
                    </Suspense>
                  </ContentContainer>
                </>
              } 
            />

            {/* Active Consultation */}
            <Route 
              path="/consultation/chat/:consultationId" 
              element={
                <ErrorBoundary>
                  <ProtectedRoute>
                    <Suspense fallback={<Loader message={loadingStates.consultation} />}>
                      <ConsultationPage />
                    </Suspense>
                  </ProtectedRoute>
                </ErrorBoundary>
              } 
            />

            {/* Consultation Summary */}
            <Route 
              path="/consultation/summary/:consultationId" 
              element={
                <ErrorBoundary>
                  <ProtectedRoute>
                    <Suspense fallback={<Loader message={loadingStates.summary} />}>
                      <ConsultationSummary />
                    </Suspense>
                  </ProtectedRoute>
                </ErrorBoundary>
              } 
            />

            {/* Find Doctors */}
            <Route 
              path="/find-doctors" 
              element={
                <Suspense fallback={<Loader message="Loading doctor finder..." />}>
                  <FindDoctors />
                </Suspense>
              } 
            />

            {/* Catch all other routes */}
            <Route 
              path="*" 
              element={<Navigate to="/" replace />} 
            />
          </Routes>
        </ErrorBoundary>
      </MainContainer>
    </Router>
  );
};

export default App;