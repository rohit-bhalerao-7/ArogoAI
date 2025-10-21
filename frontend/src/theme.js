// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4FC3F7', // Light Blue matching gradient
      light: '#81D4FA',
      dark: '#26C6DA', // Cyan matching gradient
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#26C6DA', // Cyan
      light: '#4FC3F7',
      dark: '#00ACC1',
      contrastText: '#ffffff',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
    },
    background: {
      default: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
      paper: 'rgba(255, 255, 255, 0.95)',
    },
    text: {
      primary: '#2c3e50',
      secondary: '#546e7a',
    },
    divider: 'rgba(255, 255, 255, 0.2)',
  },
  typography: {
    fontFamily: [
      'Inter',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.2,
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      letterSpacing: '0.00938em',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      letterSpacing: '0.01071em',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.02857em',
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 24, // Increased for more modern look
  },
  shadows: [
    'none',
    '0 2px 8px rgba(0, 0, 0, 0.05)',
    '0 4px 12px rgba(0, 0, 0, 0.08)',
    '0 6px 16px rgba(0, 0, 0, 0.1)',
    '0 8px 20px rgba(0, 0, 0, 0.12)',
    '0 10px 24px rgba(0, 0, 0, 0.14)',
    '0 12px 28px rgba(0, 0, 0, 0.16)',
    '0 14px 32px rgba(0, 0, 0, 0.18)',
    '0 16px 36px rgba(0, 0, 0, 0.2)',
    '0 18px 40px rgba(0, 0, 0, 0.22)',
    '0 20px 44px rgba(0, 0, 0, 0.24)',
    '0 22px 48px rgba(0, 0, 0, 0.26)',
    '0 24px 52px rgba(0, 0, 0, 0.28)',
    '0 26px 56px rgba(0, 0, 0, 0.3)',
    '0 28px 60px rgba(0, 0, 0, 0.32)',
    '0 30px 64px rgba(0, 0, 0, 0.34)',
    '0 32px 68px rgba(0, 0, 0, 0.36)',
    '0 34px 72px rgba(0, 0, 0, 0.38)',
    '0 36px 76px rgba(0, 0, 0, 0.4)',
    '0 38px 80px rgba(0, 0, 0, 0.42)',
    '0 40px 84px rgba(0, 0, 0, 0.44)',
    '0 42px 88px rgba(0, 0, 0, 0.46)',
    '0 44px 92px rgba(0, 0, 0, 0.48)',
    '0 46px 96px rgba(0, 0, 0, 0.5)',
    '0 20px 40px rgba(0, 0, 0, 0.1)', // Custom glassmorphism shadow
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          background: 'linear-gradient(135deg, #4FC3F7 0%, #26C6DA 100%)',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 24px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
          color: '#ffffff',
          boxShadow: '0 4px 15px rgba(79, 195, 247, 0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #26C6DA, #4FC3F7)',
            boxShadow: '0 6px 20px rgba(79, 195, 247, 0.4)',
          },
        },
        outlined: {
          borderColor: '#4FC3F7',
          color: '#4FC3F7',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          '&:hover': {
            backgroundColor: '#4FC3F7',
            color: '#ffffff',
            borderColor: '#4FC3F7',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 24,
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease',
            '& fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
            },
            '&:hover fieldset': {
              borderColor: '#4FC3F7',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#4FC3F7',
              borderWidth: '2px',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontWeight: 600,
        },
        colorPrimary: {
          background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
          color: '#ffffff',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          borderRadius: '24px',
          color: '#2c3e50',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          margin: '0 8px',
          textTransform: 'none',
          fontWeight: 600,
          minHeight: 48,
          transition: 'all 0.3s ease',
          '&.Mui-selected': {
            background: 'linear-gradient(135deg, #4FC3F7, #26C6DA)',
            color: '#ffffff',
          },
          '&:hover': {
            background: 'rgba(79, 195, 247, 0.1)',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          display: 'none', // Hide default indicator since we're using custom styling
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: '#4FC3F7',
        },
      },
    },
  },
});

export default theme;