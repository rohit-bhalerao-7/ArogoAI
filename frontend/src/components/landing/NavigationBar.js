import React, { useState } from 'react';
import { AppBar, Toolbar, Box, Avatar, Typography, Button, IconButton, Menu, MenuItem, useScrollTrigger, Slide } from '@mui/material';
import { Language, MedicalServices } from '@mui/icons-material';

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger({ threshold: 48 });
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'For Patients', href: '#for-patients' },
  { label: 'For Doctors', href: '#for-doctors' },
  { label: 'Security', href: '#trust-privacy' },
];

const NavigationBar = () => {
  const [anchorLang, setAnchorLang] = useState(null);
  const openLang = Boolean(anchorLang);
  return (
    <HideOnScroll>
      <AppBar elevation={0} color="transparent" position="fixed" sx={{ backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <Toolbar sx={{ maxWidth: '1440px', width: '100%', mx: 'auto', px: { xs: 2, md: 4 } }}>
          {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
              <Avatar sx={{ bgcolor: '#22D3EE', width: 44, height: 44, mr: 1.5 }}>
                <MedicalServices />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1, color: '#036c84' }}>ArogoAI</Typography>
                <Typography variant="caption" sx={{ fontSize: 11, color: 'text.secondary' }}>Healthcare Simplified</Typography>
              </Box>
            </Box>

            {/* Desktop Nav */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, flex: 1 }}>
              {navItems.map(item => (
                <Button key={item.label} href={item.href} sx={{ textTransform: 'none', color: 'text.primary', fontWeight: 500, fontSize: 15 }}>{item.label}</Button>
              ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Button size="small" startIcon={<Language />} onClick={e => setAnchorLang(e.currentTarget)} sx={{ textTransform: 'none', color: 'text.primary', display: { xs: 'none', sm: 'inline-flex' }, fontSize: 14 }}>English</Button>
              <Menu anchorEl={anchorLang} open={openLang} onClose={() => setAnchorLang(null)}>
                {['English', 'हिन्दी', 'বাংলা', 'தமிழ்', 'తెలుగు'].map(l => <MenuItem onClick={() => setAnchorLang(null)} key={l}>{l}</MenuItem>)}
              </Menu>
              <Button href="/chatbot" variant="contained" sx={{ bgcolor: '#0891B2', textTransform: 'none', fontWeight: 600, px: 3, borderRadius: 999, '&:hover': { bgcolor: '#067796' } }}>Start Diagnosis</Button>
            </Box>
        </Toolbar>
      </AppBar>
    </HideOnScroll>
  );
};

export default NavigationBar;
