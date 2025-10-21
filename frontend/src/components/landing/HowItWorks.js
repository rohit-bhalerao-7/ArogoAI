import React from 'react';
import { Box, Grid, Paper, Typography, Button } from '@mui/material';
import { ChatBubbleOutline, Psychology, Description, CalendarMonth, PlayArrow } from '@mui/icons-material';
import SectionTitle from './SectionTitle';

const steps = [
  { n: 1, title: 'Start Conversation', desc: 'Open the app and start talking to our AI assistant in your preferred language - Hindi, English, or any regional language.', icon: <ChatBubbleOutline sx={{ fontSize: 40, color: '#1d4ed8' }} />, bg: '#dbeafe', example: 'मुझे सिर दर्द और बुखार है' },
  { n: 2, title: 'AI Analysis', desc: 'Our advanced AI asks relevant follow-up questions and analyzes your symptoms using medical knowledge databases.', icon: <Psychology sx={{ fontSize: 40, color: '#047857' }} />, bg: '#d1fae5', example: 'Analyzing symptoms...' },
  { n: 3, title: 'Get Report', desc: 'Receive a comprehensive pre-diagnosis report with possible conditions, severity assessment, and recommended next steps.', icon: <Description sx={{ fontSize: 40, color: '#6d28d9' }} />, bg: '#ede9fe', example: 'Report ready: Viral fever likely' },
  { n: 4, title: 'Book Appointment', desc: 'Find nearby qualified doctors, check availability, and book instantly without waiting in queues.', icon: <CalendarMonth sx={{ fontSize: 40, color: '#b45309' }} />, bg: '#fef3c7', example: '3 doctors available nearby' },
];

const HowItWorks = () => (
  <Box id="how-it-works" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#f8fafc' }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <SectionTitle title="How ArogoAI Works" description="Get healthcare assistance in just 4 simple steps. Our AI-powered platform makes healthcare accessible and efficient for everyone." />
      <Grid container spacing={4} sx={{ mb: 12 }}>
        {steps.map(s => (
          <Grid key={s.n} item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ position: 'relative', display: 'inline-flex', mb: 4 }}>
                <Box sx={{ width: 90, height: 90, bgcolor: s.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid white', boxShadow: '0 8px 24px -6px rgba(0,0,0,0.08)' }}>{s.icon}</Box>
                <Box sx={{ position: 'absolute', top: -6, right: -6, width: 34, height: 34, bgcolor: '#0891B2', color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: 14 }}>{s.n}</Box>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>{s.title}</Typography>
              <Typography sx={{ fontSize: 14.5, color: 'text.secondary', lineHeight: 1.55, mb: 2 }}>{s.desc}</Typography>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                <Typography sx={{ fontSize: 12, color: 'text.secondary', mb: 0.5 }}>{s.n===2?'Processing...':s.n===3?'Report Status':'Live Example'}</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#0891B2' }}>{s.example}</Typography>
              </Paper>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Try Interactive Demo</Typography>
        <Typography sx={{ fontSize: 16, color: 'text.secondary', mb: 5 }}>Experience how ArogoAI works with a live demo</Typography>
        <Box sx={{ maxWidth: 620, mx: 'auto', p: 5, bgcolor: 'white', borderRadius: 5, boxShadow: '0 8px 28px -6px rgba(0,0,0,0.08)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
            <Box sx={{ width: 54, height: 54, bgcolor: '#0891B2', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>💬</Box>
            <Box sx={{ textAlign: 'left' }}>
              <Typography fontWeight={600}>ArogoAI Demo</Typography>
              <Typography variant="caption" color="text.secondary">Interactive Mode</Typography>
            </Box>
            <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
              <Button size="small" sx={{ bgcolor: '#f1f5f9', textTransform: 'none', fontSize: 12 }}>हिन्दी</Button>
              <Button size="small" variant="contained" sx={{ textTransform: 'none', fontSize: 12, bgcolor: '#0891B2', '&:hover': { bgcolor: '#067796' } }}>English</Button>
            </Box>
          </Box>
          <Paper variant="outlined" sx={{ p: 3, mb: 4, bgcolor: '#f8fafc', borderRadius: 3 }}>
            <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 1.5 }}>Hello! I'm your AI health assistant. How can I help you today?</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, bgcolor: '#0891B2', borderRadius: '50%', animation: 'pulse 1.4s ease-in-out infinite' }} />
              <Typography variant="caption" color="text.secondary">AI is typing...</Typography>
            </Box>
          </Paper>
          <Button variant="contained" startIcon={<PlayArrow />} sx={{ bgcolor: '#0891B2', textTransform: 'none', px: 4, py: 1.5, fontWeight: 600, borderRadius: 3, '&:hover': { bgcolor: '#067796' } }}>Start Demo Conversation</Button>
        </Box>
      </Box>
    </Box>
  </Box>
);

export default HowItWorks;
