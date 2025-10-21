import React from 'react';
import { Box, Typography, Grid, Button } from '@mui/material';
import { Language, GetApp } from '@mui/icons-material';

const FooterCTA = () => (
  <Box sx={{ background: 'linear-gradient(135deg,#22D3EE,#0891B2)', py: { xs: 10, md: 14 }, color: 'white' }}>
    <Box sx={{ maxWidth: 900, mx: 'auto', textAlign: 'center', px: 3 }}>
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, fontSize: { xs: 36, md: 48 } }}>Ready to Transform Your Healthcare Experience?</Typography>
      <Typography sx={{ fontSize: 18, lineHeight: 1.55, mb: 6, opacity: 0.95 }}>Join thousands of users who have already reduced their hospital waiting times by 80% with ArogoAI. Download now and get your first health assessment free.</Typography>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5, justifyContent:'center', mb: 6 }}>
        <Button variant="contained" startIcon={<GetApp />} sx={{ bgcolor: 'black', textTransform:'none', px:4, py:2, fontWeight:600, '&:hover':{ bgcolor:'#222'} }}>Google Play</Button>
        <Button variant="contained" startIcon={<GetApp />} sx={{ bgcolor: 'black', textTransform:'none', px:4, py:2, fontWeight:600, '&:hover':{ bgcolor:'#222'} }}>App Store</Button>
        <Button variant="outlined" startIcon={<Language />} sx={{ borderColor:'white', color:'white', textTransform:'none', px:4, py:2, fontWeight:600, '&:hover':{ bgcolor:'rgba(255,255,255,0.1)', borderColor:'white' } }}>Web Browser</Button>
      </Box>
      <Grid container spacing={4} sx={{ maxWidth: 600, mx:'auto' }}>
        {[{v:'Free',l:'Pre-diagnosis & Symptom Checking'},{v:'24/7',l:'Available Anytime, Anywhere'},{v:'10+',l:'Regional Languages Supported'}].map(s => (
          <Grid item xs={4} key={s.v} sx={{ textAlign:'center' }}>
            <Typography sx={{ fontWeight:700, fontSize:30 }}>{s.v}</Typography>
            <Typography sx={{ fontSize:12, opacity:0.85 }}>{s.l}</Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default FooterCTA;
