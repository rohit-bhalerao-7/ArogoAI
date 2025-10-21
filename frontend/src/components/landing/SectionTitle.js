import React from 'react';
import { Box, Typography } from '@mui/material';

const SectionTitle = ({ eyebrow, title, description, align='center', mb=10 }) => (
  <Box sx={{ textAlign: align, mb }}>
    {eyebrow && (
      <Box sx={{ display: 'inline-flex', alignItems: 'center', px: 2.5, py: 1, borderRadius: 999, bgcolor: 'rgba(2,132,199,0.10)', color: '#036c84', fontSize: 13, fontWeight: 600, mb: 3 }}>{eyebrow}</Box>
    )}
    <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: 34, md: 44 }, mb: 3, lineHeight: 1.15 }}>{title}</Typography>
    {description && <Typography sx={{ fontSize: 18, maxWidth: 900, mx: align==='center'?'auto':0, color: 'text.secondary', lineHeight: 1.55 }}>{description}</Typography>}
  </Box>
);

export default SectionTitle;
