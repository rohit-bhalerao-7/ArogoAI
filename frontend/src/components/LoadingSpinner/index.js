// src/components/LoadingSpinner/index.js
import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  textAlign: 'center',
}));

const LoadingSpinner = ({ message = 'Loading...', size = 40, color = 'primary' }) => {
  return (
    <LoadingContainer>
      <CircularProgress size={size} color={color} />
      <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
        {message}
      </Typography>
    </LoadingContainer>
  );
};

export default LoadingSpinner;