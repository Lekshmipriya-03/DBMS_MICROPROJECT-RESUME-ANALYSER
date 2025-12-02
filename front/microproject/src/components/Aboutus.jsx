import React from 'react';
import { Box, Typography, Container, Divider, List, ListItem, ListItemText } from '@mui/material';

const Aboutus = () => {
  return (
    <Box
      sx={{
        minHeight: '85vh',
        backgroundColor: '#f5f5f7',
        display: 'flex',
        alignItems: 'center',
        py: 10,
      }}
    >
      <Container maxWidth="md" sx={{ backgroundColor: '#fff', p: 6, borderRadius: 4, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom align="center" sx={{ color: '#2e3a59' }}>
          About AI Resumer
        </Typography>
        <Divider sx={{ mb: 4, borderColor: '#90a4ae' }} />

        <Typography variant="body1" paragraph sx={{ fontSize: '1.125rem', color: '#455a64', lineHeight: 1.7 }}>
          AI Resumer is an innovative resume platform designed to bridge the gap between talented professionals and
          forward-thinking companies. Our platform empowers job seekers to upload and optimize their resumes with the
          help of AI-driven tools, ensuring they stand out in competitive job markets.
        </Typography>

        <Typography variant="body1" paragraph sx={{ fontSize: '1.125rem', color: '#455a64', lineHeight: 1.7 }}>
          At the same time, companies can browse through verified, well-structured resumes to identify and select
          the most deserving candidates quickly and efficiently. This creates a seamless connection between recruiters
          and potential hires, saving time and improving recruitment quality.
        </Typography>

        <Typography variant="body1" paragraph sx={{ fontSize: '1.125rem', color: '#455a64', lineHeight: 1.7 }}>
          Additionally, AI Resumer fosters a community of learners by allowing users to explore and review resumes uploaded
          by others. This unique feature provides invaluable insights into different resume styles, formats, and content,
          enabling you to improve your own resume continuously.
        </Typography>

        <Typography variant="h5" fontWeight="bold" sx={{ mt: 5, mb: 2, color: '#2e3a59' }}>
          Key Features:
        </Typography>
        <List dense sx={{ color: '#37474f', fontSize: '1.1rem' }}>
          <ListItem>
            <ListItemText primary="Upload and manage your resume with AI-powered optimization." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Companies can search, filter, and select top candidates efficiently." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Explore a curated collection of real resumes to learn and get inspired." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Personalized resume feedback and tips to improve your chances." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Secure platform with privacy controls for your resume visibility." />
          </ListItem>
        </List>

        <Typography variant="body1" paragraph sx={{ fontSize: '1.125rem', color: '#455a64', lineHeight: 1.7, mt: 4 }}>
          Whether you're looking for your next career opportunity or aiming to discover the best talent for your company,
          AI Resumer is your trusted partner. Join us today and take the first step towards career success.
        </Typography>
      </Container>
    </Box>
  );
};

export default Aboutus;