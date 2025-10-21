import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import { Lock, FactCheck, PersonAddAlt1, Shield, WorkspacePremium, CheckCircleOutline, Business } from '@mui/icons-material';
import SectionTitle from './SectionTitle';

const security = [
  { icon: <Lock sx={{ fontSize: 40, color: '#1d4ed8' }} />, title: 'End-to-End Encryption', desc: 'All your conversations and health data are encrypted using military-grade AES-256 encryption. Even we cannot access your personal information.', bullets: ['256-bit encryption','Zero-knowledge architecture','Secure data transmission'], bg:'#eff6ff' },
  { icon: <FactCheck sx={{ fontSize: 40, color: '#047857' }} />, title: 'Regulatory Compliance', desc: 'Fully compliant with Indian healthcare regulations, DPDP Act 2023, and international standards like HIPAA and GDPR.', bullets: ['DPDP Act 2023 compliant','HIPAA standards','ISO 27001 certified'], bg:'#ecfdf5' },
  { icon: <PersonAddAlt1 sx={{ fontSize: 40, color: '#6d28d9' }} />, title: 'Data Ownership', desc: 'You own your health data completely. Delete your account anytime and all your data is permanently removed from our systems.', bullets: ['Complete data control','Right to deletion','Data portability'], bg:'#f5f3ff' },
];

const partners = [
  { icon:<Business sx={{ fontSize: 44, color: '#1d4ed8' }} />, title:'AIIMS Partnership', subtitle:'Clinical validation with AIIMS New Delhi', bg:'#dbeafe' },
  { icon:<WorkspacePremium sx={{ fontSize: 44, color: '#047857' }} />, title:'ISO 27001', subtitle:'Information security management certified', bg:'#d1fae5' },
  { icon:<Shield sx={{ fontSize: 44, color: '#6d28d9' }} />, title:'SOC 2 Type II', subtitle:'Security and availability audited', bg:'#ede9fe' },
  { icon:<CheckCircleOutline sx={{ fontSize: 44, color: '#b45309' }} />, title:'MeitY Recognized', subtitle:'Ministry of Electronics & IT approved', bg:'#ffedd5' },
];

const board = [
  { name:'Dr. Rajesh Malhotra', role:'Chief of Orthopedics, AIIMS Delhi' },
  { name:'Dr. Sunita Maheshwari', role:'Senior Physician, PGI Chandigarh' },
  { name:'Dr. Arun Kumar', role:'Digital Health Expert, NIMHANS' },
];

const TrustSecurity = () => (
  <Box id="trust-privacy" sx={{ py: { xs: 10, md: 14 }, background: 'linear-gradient(135deg,#f0fdfa,#f0f9ff 40%,#ecfeff)' }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <SectionTitle eyebrow="Trust & Security" title="Your Health Data is Safe with Us" description="We understand the sensitivity of health information. ArogoAI is built with enterprise-grade security and follows all Indian healthcare data protection regulations." />
      <Grid container spacing={4} sx={{ mb: 10 }}>
        {security.map(s => (
          <Grid item xs={12} md={4} key={s.title}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, boxShadow: '0 4px 20px -4px rgba(0,0,0,0.08)', bgcolor:'white' }}>
              <Box sx={{ width: 64, height: 64, bgcolor: s.bg, borderRadius: 4, mb: 3, display:'flex', alignItems:'center', justifyContent:'center' }}>{s.icon}</Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>{s.title}</Typography>
              <Typography sx={{ fontSize: 14.5, color:'text.secondary', lineHeight:1.55, mb: 2 }}>{s.desc}</Typography>
              <Box sx={{ display:'flex', flexDirection:'column', gap:1 }}>
                {s.bullets.map(b => <Box key={b} sx={{ display:'flex', alignItems:'center', gap:1, fontSize:13 }}><CheckCircleOutline sx={{ fontSize: 16, color:'#10b981' }} />{b}</Box>)}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
      <Paper elevation={0} sx={{ p: 6, borderRadius: 5, mb: 10 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 5, textAlign:'center' }}>Trusted Partnerships & Certifications</Typography>
        <Grid container spacing={4}>
          {partners.map(p => (
            <Grid item xs={6} md={3} key={p.title}>
              <Box sx={{ textAlign:'center' }}>
                <Box sx={{ width: 90, height: 90, bgcolor: p.bg, borderRadius: 5, mb: 2, display:'flex', alignItems:'center', justifyContent:'center' }}>{p.icon}</Box>
                <Typography sx={{ fontWeight: 700, fontSize: 15, mb:0.5 }}>{p.title}</Typography>
                <Typography sx={{ fontSize: 12, color:'text.secondary' }}>{p.subtitle}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
      <Paper elevation={0} sx={{ p: 6, borderRadius: 5 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 5, textAlign:'center' }}>Medical Advisory Board</Typography>
        <Grid container spacing={4}>
          {board.map(m => (
            <Grid item xs={12} md={4} key={m.name}>
              <Box sx={{ textAlign:'center' }}>
                <Box sx={{ width: 96, height: 96, bgcolor: '#e5e7eb', mx:'auto', borderRadius: '50%', mb:2 }} />
                <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{m.name}</Typography>
                <Typography sx={{ fontSize: 12.5, color:'text.secondary', mt:0.5 }}>{m.role}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Typography sx={{ textAlign:'center', mt: 6, pt: 4, borderTop: '1px solid #e5e7eb', fontSize: 14, color:'text.secondary', maxWidth: 900, mx:'auto' }}>Our medical advisory board comprises leading healthcare professionals from top institutions across India, ensuring clinical accuracy and ethical healthcare practices in everything we do.</Typography>
      </Paper>
    </Box>
  </Box>
);

export default TrustSecurity;
