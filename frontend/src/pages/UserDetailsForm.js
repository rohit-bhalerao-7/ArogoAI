// src/pages/UserDetailsForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { startConsultation } from '../redux/slices/consultationSlice';
import { styled } from '@mui/material/styles';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  MenuItem,
  Box,
  CircularProgress,
  Alert,
  Avatar,
} from '@mui/material';
import {
  Person,
  Height,
  Email,
  Assignment,
} from '@mui/icons-material';

// Styled Components matching landing page design
const GradientBackground = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2),
}));

const ModernContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(2),
}));

const FormCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: theme.spacing(3),
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  maxWidth: 800,
  margin: 'auto',
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1.5, 4),
  textTransform: 'none',
  fontWeight: 600,
  background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(79, 195, 247, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #26C6DA, #4FC3F7)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(79, 195, 247, 0.4)',
  },
  '&:disabled': {
    background: 'rgba(0, 0, 0, 0.12)',
    transform: 'none',
  },
}));

const ModernTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(2),
    background: 'rgba(255, 255, 255, 0.9)',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const UserDetailsForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    email: '',
    mobile: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Submitting data:', formData);

      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'age', 'gender', 'height', 'weight'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      }

      // Validate age
      if (formData.age < 1 || formData.age > 120) {
        throw new Error('Please enter a valid age between 1 and 120');
      }

      // Validate height
      if (formData.height < 50 || formData.height > 250) {
        throw new Error('Please enter a valid height between 50 and 250 cm');
      }

      // Validate weight
      if (formData.weight < 10 || formData.weight > 300) {
        throw new Error('Please enter a valid weight between 10 and 300 kg');
      }

      // Start consultation using Redux action
      const result = await dispatch(startConsultation(formData)).unwrap();
      
      console.log('Consultation started successfully:', result);

      // Navigate to consultation page
      if (result.consultationId) {
        navigate(`/consultation/chat/${result.consultationId}`);
      } else {
        throw new Error('No consultation ID received from server');
      }
    } catch (error) {
      console.error('Error starting consultation:', error);
      setError(error.message || 'Failed to start consultation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <ModernContainer maxWidth="md">
        <FormCard elevation={0}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar sx={{ 
              width: 80, 
              height: 80, 
              margin: '0 auto 16px',
              background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)'
            }}>
              <Assignment sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h3" gutterBottom sx={{
              background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}>
              Patient Information
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Please provide your details to start the consultation
            </Typography>
          </Box>

          {error && (
            <Alert 
              severity="error" 
              sx={{ mb: 3, borderRadius: 2 }}
              onClose={() => setError('')}
            >
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Personal Information */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Person sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    Personal Information
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  inputProps={{ min: 1, max: 120 }}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  select
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  variant="outlined"
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </ModernTextField>
              </Grid>

              {/* Physical Information */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, mt: 2 }}>
                  <Height sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    Physical Information
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={formData.height}
                  onChange={handleChange}
                  inputProps={{ min: 50, max: 250 }}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  required
                  fullWidth
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleChange}
                  inputProps={{ min: 10, max: 300 }}
                  variant="outlined"
                />
              </Grid>

              {/* Contact Information */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, mt: 2 }}>
                  <Email sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    Contact Information (Optional)
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <ModernTextField
                  fullWidth
                  label="Mobile Number"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>

              {/* Submit Button */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                  <ActionButton
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{ minWidth: 200 }}
                  >
                    {loading ? (
                      <>
                        <CircularProgress size={24} color="inherit" sx={{ mr: 1 }} />
                        Starting Consultation...
                      </>
                    ) : (
                      'Start Consultation'
                    )}
                  </ActionButton>
                </Box>
              </Grid>
            </Grid>
          </form>

          {/* Privacy Notice */}
          <Box sx={{ mt: 4, p: 2, backgroundColor: 'rgba(79, 195, 247, 0.1)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" align="center">
              <strong>Privacy Notice:</strong> Your personal information is secure and will only be used for medical consultation purposes. 
              We follow strict privacy guidelines to protect your health data.
            </Typography>
          </Box>
        </FormCard>
      </ModernContainer>
    </GradientBackground>
  );
};

export default UserDetailsForm;