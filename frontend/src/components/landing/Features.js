import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import { Science, Description, Place, EventAvailable, Language, Mic, Wifi } from '@mui/icons-material';
import SectionTitle from './SectionTitle';

const main = [
  { icon: <Science sx={{ fontSize: 42, color: '#1d4ed8' }} />, title: 'AI Symptom Checker', desc: 'Advanced AI analyzes your symptoms in real-time, providing accurate preliminary assessments in your local language.', bullets: ['Multi-language support','Voice recognition','Instant results'], bg: '#eff6ff' },
  { icon: <Description sx={{ fontSize: 42, color: '#047857' }} />, title: 'Smart Pre-Diagnosis Reports', desc: 'Comprehensive reports with patient-friendly summaries and detailed medical information for healthcare providers.', bullets: ['Easy-to-understand format','Shareable with doctors','Treatment recommendations'], bg: '#ecfdf5' },
  { icon: <Place sx={{ fontSize: 42, color: '#6d28d9' }} />, title: 'Nearby Doctor Finder', desc: 'Find qualified doctors near you with real-time availability, ratings, and instant booking capabilities.', bullets: ['GPS-based search','Real-time availability','One-tap booking'], bg: '#f5f3ff' },
  { icon: <EventAvailable sx={{ fontSize: 42, color: '#b45309' }} />, title: 'Instant Booking', desc: 'Book appointments instantly without long waits or complex procedures. Get confirmed slots in seconds.', bullets: ['No waiting in queues','Instant confirmation','Reminder notifications'], bg: '#fefce8' },
];

const extra = [
  { icon: <Language sx={{ fontSize: 30, color: '#1d4ed8' }} />, title: 'Regional Language Support', desc: 'Communicate in Hindi, Bengali, Tamil, Telugu, Marathi, and 8+ other regional languages with automatic detection.', chips: ['हिन्दी','বাংলা','தமிழ்','తెలుగు'], bg: '#eff6ff' },
  { icon: <Mic sx={{ fontSize: 30, color: '#047857' }} />, title: 'Voice-First Interface', desc: 'Designed for users who prefer speaking over typing. Advanced voice recognition works even with regional accents.', bullets: ['Accent recognition','Offline capable'], bg: '#ecfdf5' },
  { icon: <Wifi sx={{ fontSize: 30, color: '#dc2626' }} />, title: 'Works on Slow Networks', desc: 'Optimized for 2G/3G networks common in Tier 2 & 3 cities. Core features work even offline.', bullets: ['Low bandwidth','Offline mode'], bg: '#fef2f2' },
];

const Features = () => (
  <Box id="features" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'white' }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <SectionTitle title="Powerful Features for Better Healthcare" description="ArogoAI combines cutting-edge AI technology with deep understanding of Indian healthcare needs to deliver exceptional patient experiences." />
      <Grid container spacing={4} sx={{ mb: 10 }}>
        {main.map(f => (
          <Grid key={f.title} item xs={12} sm={6} md={3}>
            <Paper elevation={0} sx={{ p: 4, height: '100%', borderRadius: 4, border: '1px solid #e5e7eb', '&:hover': { boxShadow: '0 4px 24px -2px rgba(0,0,0,0.08)' }, transition: '0.3s' }}>
              <Box sx={{ width: 64, height: 64, borderRadius: 4, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', background: f.bg }}>{f.icon}</Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>{f.title}</Typography>
              <Typography sx={{ fontSize: 14.5, color: 'text.secondary', lineHeight: 1.55, mb: 2 }}>{f.desc}</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {f.bullets.map(b => <Box key={b} sx={{ display: 'flex', alignItems: 'center', gap: 1.2, fontSize: 13 }}><Box sx={{ width: 6, height: 6, bgcolor: '#10b981', borderRadius: '50%' }} />{b}</Box>)}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={4}>
        {extra.map(f => (
          <Grid key={f.title} item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, background: f.bg }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box sx={{ width: 46, height: 46, bgcolor: 'white', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{f.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{f.title}</Typography>
              </Box>
              <Typography sx={{ fontSize: 14.5, color: 'text.secondary', lineHeight: 1.55, mb: 2 }}>{f.desc}</Typography>
              {f.chips && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.2, mb: 1 }}>{f.chips.map(c => <Box key={c} sx={{ bgcolor: 'white', px: 1.5, py: 0.5, borderRadius: 999, fontSize: 12, fontWeight: 600 }}>{c}</Box>)}</Box>}
              {f.bullets && <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>{f.bullets.map(b => <Box key={b} sx={{ display: 'flex', alignItems: 'center', gap: 1.2, fontSize: 13 }}><Box sx={{ width: 6, height: 6, bgcolor: '#10b981', borderRadius: '50%' }} />{b}</Box>)}</Box>}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default Features;
