import React, { useState } from 'react';
import { Box, Grid, Typography, Chip, Button, Avatar, Paper, IconButton, TextField } from '@mui/material';
import { Message, PlayArrow, Shield, Language, AccessTime, Mic, Send, Person } from '@mui/icons-material';

const Hero = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'नमस्ते! मैं आपका स्वास्थ्य सहायक हूँ। आप कैसा महसूस कर रहे हैं?' },
    { role: 'user', text: 'I have been having headaches and fever since yesterday' },
    { role: 'ai', text: 'I understand. Let me ask a few more questions to help assess your condition...' }
  ]);
  const [input, setInput] = useState('');
  const send = () => { if (input.trim()) { setMessages(m => [...m, { role: 'user', text: input }]); setInput(''); } };
  return (
    <Box id="home" sx={{ position: 'relative', minHeight: '100vh', background: 'linear-gradient(135deg,#22D3EE 0%,#0891B2 100%)', pt: 16, pb: 10, overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      <Box sx={{ position: 'relative', maxWidth: '1440px', mx: 'auto', px: { xs: 3, md: 6 } }}>
        <Grid container spacing={10} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ color: 'white' }}>
              <Chip label="AI-Powered Healthcare" icon={<Box component="span" sx={{ width: 8, height: 8, bgcolor: '#67e8f9', borderRadius: '50%' }} />} sx={{ mb: 5, bgcolor: 'rgba(255,255,255,0.12)', color: 'white', px: 2, py: 1, backdropFilter: 'blur(6px)', fontWeight: 500 }} />
              <Typography variant="h2" sx={{ fontWeight: 700, lineHeight: 1.1, fontSize: { xs: 42, md: 60 }, mb: 1 }}>Skip the Queue.</Typography>
              <Typography variant="h2" sx={{ fontWeight: 700, lineHeight: 1.1, fontSize: { xs: 42, md: 60 }, color: '#FED502', mb: 1 }}>Smarter Pre-Diagnosis.</Typography>
              <Typography variant="h2" sx={{ fontWeight: 700, lineHeight: 1.1, fontSize: { xs: 42, md: 60 }, mb: 4 }}>Faster Care.</Typography>
              <Typography sx={{ fontSize: 18, maxWidth: 560, lineHeight: 1.55, color: 'rgba(255,255,255,0.9)', mb: 5 }}>
                Get instant AI-powered health assessments and connect with nearby doctors in your local language. Reducing waiting times for healthcare in Tier 2 & 3 cities across India.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 6 }}>
                <Button href="/chatbot" variant="contained" startIcon={<Message />} sx={{ bgcolor: 'white', color: '#0891B2', fontWeight: 600, px: 4, py: 2, borderRadius: 2, textTransform: 'none', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}>Start Free Diagnosis</Button>
                <Button variant="outlined" startIcon={<PlayArrow />} sx={{ borderColor: 'white', color: 'white', fontWeight: 600, px: 4, py: 2, borderRadius: 2, textTransform: 'none', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: 'white' } }}>Watch Demo</Button>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5, fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}><Shield sx={{ fontSize: 20 }} />100% Private & Secure</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}><Language sx={{ fontSize: 20 }} />10+ Regional Languages</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}><AccessTime sx={{ fontSize: 20 }} />24/7 Available</Box>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative', maxWidth: 440, mx: 'auto' }}>
              <Paper elevation={8} sx={{ borderRadius: 6, overflow: 'hidden' }}>
                <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2, background: 'linear-gradient(135deg,#22D3EE,#0891B2)' }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.22)', width: 46, height: 46 }}><Person sx={{ color: 'white' }} /></Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={600} sx={{ color: 'white' }}>ArogoAI Assistant</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Box sx={{ width: 8, height: 8, bgcolor: '#4ade80', borderRadius: '50%' }} />
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)' }}>Online</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Mic sx={{ fontSize: 20, color: 'rgba(255,255,255,0.85)' }} />
                    <Chip size="small" label="हिन्दी" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }} />
                  </Box>
                </Box>
                <Box sx={{ p: 2.5, backgroundColor: '#f1f5f9', minHeight: 430 }}>
                  {messages.map((m, i) => (
                    <Box key={i} sx={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', mb: 2 }}>
                      {m.role === 'ai' && <Avatar sx={{ width: 30, height: 30, bgcolor: '#0891B2', mr: 1 }}><Person sx={{ fontSize: 16, color: 'white' }} /></Avatar>}
                      <Box sx={{ backgroundColor: m.role === 'user' ? '#0891B2' : 'white', color: m.role === 'user' ? 'white' : 'text.primary', px: 2, py: 1.2, borderRadius: 2, maxWidth: '75%', fontSize: 13, boxShadow: m.role === 'ai' ? '0 1px 3px rgba(0,0,0,0.12)' : 'none' }}>{m.text}</Box>
                    </Box>
                  ))}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 999, px: 1, py: 0.5 }}>
                    <TextField value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==='Enter'&&send()} placeholder="Type your symptoms..." variant="standard" InputProps={{ disableUnderline: true }} sx={{ flex: 1, '& input': { fontSize: 13, py: 0.5 } }} />
                    <IconButton size="small" sx={{ bgcolor: '#0891B2', color: 'white', '&:hover': { bgcolor: '#067796' } }} onClick={send}><Send sx={{ fontSize: 16 }} /></IconButton>
                  </Box>
                </Box>
              </Paper>
              <Box sx={{ position: 'absolute', top: -20, right: -20, width: 90, height: 90, bgcolor: '#FED502', borderRadius: '50%', boxShadow: '0 12px 30px rgba(254,213,2,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AccessTime sx={{ fontSize: 38, color: '#0891B2' }} />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Hero;
