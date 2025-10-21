import React from 'react';
import { Box, Grid, Typography, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn, YouTube, MedicalServices } from '@mui/icons-material';

const quickLinks = ['Home','Features','How It Works','For Patients','For Doctors','Privacy & Security'];
const supportLinks = ['Help Center','Contact Us','FAQ','Medical Disclaimer','Terms of Service','Privacy Policy'];

const SiteFooter = () => (
  <Box component="footer" sx={{ backgroundColor: '#111827', color: 'white', pt: 10, pb: 6 }}>
    <Box sx={{ maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
      <Grid container spacing={8}>
        <Grid item xs={12} md={4}>
          <Box sx={{ display:'flex', alignItems:'center', mb: 3 }}>
            <Box sx={{ width: 52, height: 52, bgcolor: 'linear-gradient(135deg,#22D3EE,#0891B2)', background: 'linear-gradient(135deg,#22D3EE,#0891B2)', borderRadius: 3, display:'flex', alignItems:'center', justifyContent:'center', mr:2 }}>
              <MedicalServices />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>ArogoAI</Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>Healthcare Simplified</Typography>
            </Box>
          </Box>
          <Typography sx={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', mb: 3 }}>Making quality healthcare accessible to everyone in Tier 2 & 3 cities of India through AI-powered pre-diagnosis and smart doctor recommendations.</Typography>
          <Box sx={{ display:'flex', gap:1 }}>
            {[Facebook,Twitter,Instagram,LinkedIn,YouTube].map(I => <IconButton key={I.name} sx={{ bgcolor:'#1f2937', color:'rgba(255,255,255,0.7)', '&:hover':{ bgcolor:'#374151' } }}><I /></IconButton>)}
          </Box>
        </Grid>
        <Grid item xs={12} md={8}>
          <Grid container spacing={4}>
            <Grid item xs={6} sm={3}>
              <Typography sx={{ fontWeight:600, color:'#06b6d4', mb:2 }}>Quick Links</Typography>
              <Box sx={{ display:'flex', flexDirection:'column', gap:1 }}>
                {quickLinks.map(l => <Typography key={l} component="a" href={`#${l.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-')}`} sx={{ fontSize:13.5, color:'rgba(255,255,255,0.65)', textDecoration:'none', '&:hover':{ color:'#06b6d4' } }}>{l}</Typography>)}
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography sx={{ fontWeight:600, color:'#06b6d4', mb:2 }}>Support</Typography>
              <Box sx={{ display:'flex', flexDirection:'column', gap:1 }}>
                {supportLinks.map(l => <Typography key={l} component="a" href="#" sx={{ fontSize:13.5, color:'rgba(255,255,255,0.65)', textDecoration:'none', '&:hover':{ color:'#06b6d4' } }}>{l}</Typography>)}
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography sx={{ fontWeight:600, color:'#06b6d4', mb:2 }}>Contact</Typography>
              <Box sx={{ fontSize:13.5, color:'rgba(255,255,255,0.65)', display:'flex', flexDirection:'column', gap:1 }}>
                <span>Email: support@arogoai.com</span>
                <span>Phone: +91 1800-123-4567</span>
                <span>Address: Bangalore, India</span>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography sx={{ fontWeight:600, color:'#06b6d4', mb:2 }}>Legal</Typography>
              <Box sx={{ display:'flex', flexDirection:'column', gap:1, fontSize:13.5, color:'rgba(255,255,255,0.65)' }}>
                <span>Terms</span>
                <span>Privacy</span>
                <span>Cookies</span>
                <span>Legal</span>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Box sx={{ borderTop: '1px solid #1f2937', mt: 8, pt: 4, textAlign:'center', fontSize: 13, color:'rgba(255,255,255,0.55)' }}>© 2025 ArogoAI. All rights reserved.</Box>
    </Box>
  </Box>
);

export default SiteFooter;
