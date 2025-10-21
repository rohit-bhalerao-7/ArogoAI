import React from 'react';
import { Box, Grid, Typography, Paper, Avatar } from '@mui/material';
import { AccessTime, ChatBubbleOutline, Shield, CurrencyRupee, Star } from '@mui/icons-material';
import SectionTitle from './SectionTitle';

const benefits = [
  { icon: <AccessTime sx={{ fontSize: 38, color: '#1d4ed8' }} />, title: 'Save Hours of Waiting', desc: 'No more long queues at hospitals. Get instant health assessments and skip directly to confirmed appointments.' },
  { icon: <ChatBubbleOutline sx={{ fontSize: 38, color: '#047857' }} />, title: 'Speak Your Language', desc: 'Communicate comfortably in Hindi, Bengali, Tamil, Telugu, or any regional language you prefer.' },
  { icon: <Shield sx={{ fontSize: 38, color: '#6d28d9' }} />, title: '100% Private & Secure', desc: 'Your health information is encrypted and never shared. Complete privacy guaranteed with every interaction.' },
  { icon: <CurrencyRupee sx={{ fontSize: 38, color: '#b45309' }} />, title: 'Affordable Healthcare', desc: 'Free pre-diagnosis and symptom checking. Pay only when you book actual doctor appointments.' },
];

const testimonials = [
  { name: 'Sunita Devi', location: 'Kanpur, Uttar Pradesh', text: 'ArogoAI ने मेरी जिंदगी आसान बना दी है। अब मुझे घंटों अस्पताल में इंतजार नहीं करना पड़ता। घर बैठे ही पता चल जाता है कि डॉक्टर से मिलना जरूरी है या नहीं।' },
  { name: 'Ramesh Kumar', location: 'Patna, Bihar', text: 'बहुत अच्छा ऐप है। हिंदी में बात कर सकते हैं और तुरंत पता चल जाता है कि क्या समस्या हो सकती है। डॉक्टर भी मिल जाते हैं पास में।' },
  { name: 'Lakshmi Reddy', location: 'Vizag, Andhra Pradesh', text: "Very helpful app! I can speak in Telugu and it understands everything. My children also use it when they're not feeling well. Great for our family." },
];

const PatientsSection = () => (
  <Box id="for-patients" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'white' }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <SectionTitle eyebrow="For Patients" title="Healthcare Made Simple for Everyone" description="ArogoAI is designed specifically for patients in Tier 2 & 3 cities who need quick, reliable healthcare guidance without the complexity." align="left" />
      <Grid container spacing={6}>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={4} sx={{ mb: 6 }}>
            {benefits.map(b => (
              <Grid item xs={12} sm={6} key={b.title}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ width: 68, height: 68, bgcolor: '#f1f5f9', borderRadius: 4, mb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{b.icon}</Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>{b.title}</Typography>
                  <Typography sx={{ fontSize: 13, color: 'text.secondary', lineHeight: 1.55 }}>{b.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Paper variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <Box sx={{ background: 'linear-gradient(135deg,#22D3EE,#0891B2)', p: 2.5 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: 'white' }}>ArogoAI Assistant</Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>Online</Typography>
            </Box>
            <Box sx={{ p: 2.5, bgcolor: '#f8fafc' }}>
              <Paper sx={{ p: 1.5, mb: 1.5, bgcolor: '#f1f5f9' }} variant="outlined"><Typography sx={{ fontSize: 13 }}>Hello! I'm your AI health assistant. How can I help you today?</Typography></Paper>
              <Paper sx={{ p: 1.5, mb: 1.5, bgcolor: '#0891B2', color: 'white', ml: '15%' }}><Typography sx={{ fontSize: 13 }}>I have been feeling tired and having headaches</Typography></Paper>
              <Paper sx={{ p: 1.5, mb: 1.5, bgcolor: '#f1f5f9' }} variant="outlined"><Typography sx={{ fontSize: 13 }}>I understand. Can you tell me how long you've been experiencing these symptoms?</Typography></Paper>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {testimonials.map(t => (
              <Paper key={t.name} elevation={0} sx={{ p: 3, borderRadius: 4, boxShadow: '0 2px 6px rgba(0,0,0,0.04)', border: '1px solid #e5e7eb' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                  <Avatar sx={{ width: 46, height: 46, bgcolor: '#22D3EE' }}>{t.name.charAt(0)}</Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontWeight: 600, fontSize: 15 }}>{t.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{t.location}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>{[...Array(5)].map((_,i)=><Star key={i} sx={{ fontSize: 16, color: '#fbbf24' }} />)}</Box>
                </Box>
                <Typography sx={{ fontSize: 13.5, color: 'text.secondary', lineHeight: 1.55 }}>&ldquo;{t.text}&rdquo;</Typography>
              </Paper>
            ))}
            <Box sx={{ bgcolor: 'linear-gradient(135deg,#22D3EE,#0891B2)', background: 'linear-gradient(135deg,#22D3EE,#0891B2)', p: 4, borderRadius: 4, color: 'white' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Trusted by Thousands</Typography>
              <Grid container>
                {[{v:'50K+',l:'Happy Patients'},{v:'2.5L+',l:'Consultations'},{v:'95%',l:'Accuracy Rate'}].map(s=> <Grid key={s.v} item xs={4} sx={{ textAlign: 'center' }}><Typography sx={{ fontWeight: 700, fontSize: 30 }}>{s.v}</Typography><Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)' }}>{s.l}</Typography></Grid>)}
              </Grid>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  </Box>
);

export default PatientsSection;
