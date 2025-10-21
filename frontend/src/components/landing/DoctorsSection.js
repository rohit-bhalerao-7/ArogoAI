import React from 'react';
import { Box, Grid, Typography, Paper, Avatar, Button } from '@mui/material';
import { PersonAddAlt1, CalendarMonth, TrendingUp, Smartphone } from '@mui/icons-material';
import SectionTitle from './SectionTitle';

const benefits = [
  { icon: <PersonAddAlt1 sx={{ fontSize: 32, color: '#047857' }} />, title: 'Quality Pre-Screened Patients', desc: 'Receive patients with detailed pre-diagnosis reports, saving consultation time and improving patient outcomes.' },
  { icon: <CalendarMonth sx={{ fontSize: 32, color: '#1d4ed8' }} />, title: 'Optimized Scheduling', desc: 'Automated appointment booking with real-time calendar sync. Reduce no-shows by 60% with confirmed bookings.' },
  { icon: <TrendingUp sx={{ fontSize: 32, color: '#6d28d9' }} />, title: 'Grow Your Practice', desc: 'Expand your patient base in Tier 2 & 3 cities. Get discovered by patients who need your expertise most.' },
  { icon: <Smartphone sx={{ fontSize: 32, color: '#b45309' }} />, title: 'Easy Digital Integration', desc: 'Simple onboarding process. Manage appointments, patient reports, and practice analytics from one dashboard.' },
];

const docsTestimonials = [
  { name: 'Dr. Amit Patel', spec: 'General Physician • Surat', text: 'ArogoAI has transformed my practice. Patients come prepared with detailed symptoms, making consultations more efficient.' },
  { name: 'Dr. Meera Singh', spec: 'Internal Medicine • Indore', text: 'My patient volume has increased by 40% since joining ArogoAI. The pre-diagnosis reports are incredibly helpful.' },
];

const DoctorsSection = () => (
  <Box id="for-doctors" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#f8fafc' }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <SectionTitle eyebrow="For Healthcare Professionals" title="Join India's Smartest Healthcare Network" description="Connect with pre-screened patients, reduce no-shows, and grow your practice with ArogoAI's intelligent patient referral system." align="left" />
      <Grid container spacing={10}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Doctor Dashboard Preview</Typography>
          <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 4 }}>Streamlined interface for healthcare professionals</Typography>
          <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 4px 30px -6px rgba(0,0,0,0.12)' }}>
            <Box sx={{ p: 3, background: 'linear-gradient(135deg,#22D3EE,#0891B2)', color: 'white' }}>
              <Typography sx={{ fontWeight: 600 }}>Today's Schedule</Typography>
              <Box sx={{ display: 'flex', gap: 3, mt: 1, fontSize: 13 }}>
                <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', px: 1.5, py: 0.5, borderRadius: 999 }}>12 Scheduled</Box>
                <Box sx={{ opacity: 0.85 }}>Next: 2:30 PM</Box>
              </Box>
            </Box>
            <Box sx={{ p: 3 }}>
              {[{n:'Priya Sharma',diag:'Pre-diagnosis: Viral fever',time:'2:30 PM'},{n:'Rajesh Kumar',diag:'Pre-diagnosis: Hypertension',time:'3:00 PM'}].map(a => (
                <Box key={a.n} sx={{ display: 'flex', alignItems: 'center', mb: 2.5, bgcolor: '#f1f5f9', p: 1.5, borderRadius: 2 }}>
                  <Avatar sx={{ mr: 1.5, width: 44, height: 44 }}>{a.n.charAt(0)}</Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{a.n}</Typography>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{a.diag}</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#0891B2' }}>{a.time}</Typography>
                    <Box sx={{ fontSize: 11, bgcolor: '#dcfce7', color: '#15803d', borderRadius: 1, px: 1, py: 0.3, fontWeight: 600 }}>ArogoAI Referral</Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {[{v:'156',l:'New Patients'},{v:'4.9',l:'Avg Rating'}].map(s => (
              <Grid item xs={6} key={s.v}>
                <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: s.v==='156'?'#ecfdf5':'#eff6ff' }}>
                  <Typography sx={{ fontSize: 26, fontWeight: 700, color: s.v==='156'?'#047857':'#1d4ed8' }}>{s.v}</Typography>
                  <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{s.l}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={3} sx={{ mb: 5 }}>
            {benefits.map(b => (
              <Grid item xs={12} sm={6} key={b.title}>
                <Paper elevation={0} sx={{ p: 2.5, height: '100%', borderRadius: 3, border: '1px solid #e5e7eb' }}>
                  <Box sx={{ width: 50, height: 50, bgcolor: '#f1f5f9', borderRadius: 2, display:'flex', alignItems:'center', justifyContent:'center', mb:1 }}>
                    {b.icon}
                  </Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 14.5, mb: 0.5 }}>{b.title}</Typography>
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary', lineHeight: 1.55 }}>{b.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, bgcolor: '#f0fdf4' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>What Doctors Are Saying</Typography>
            {docsTestimonials.map(d => (
              <Box key={d.name} sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <Avatar sx={{ width: 46, height: 46, bgcolor: '#ddd' }}>{d.name.charAt(0)}</Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{d.name}</Typography>
                  <Typography sx={{ fontSize: 11.5, color: 'text.secondary', mb: 0.5 }}>{d.spec}</Typography>
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary', lineHeight: 1.5 }}>&ldquo;{d.text}&rdquo;</Typography>
                </Box>
              </Box>
            ))}
          </Paper>
          <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
            <Button variant="contained" sx={{ flex:1, bgcolor:'#0891B2', textTransform:'none', fontWeight:600, '&:hover':{bgcolor:'#067796'} }}>Join as Doctor</Button>
            <Button variant="outlined" sx={{ flex:1, textTransform:'none', borderColor:'#0891B2', color:'#0891B2', fontWeight:600, '&:hover':{ bgcolor:'#0891B2', color:'white'} }}>Schedule Demo Call</Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  </Box>
);

export default DoctorsSection;
