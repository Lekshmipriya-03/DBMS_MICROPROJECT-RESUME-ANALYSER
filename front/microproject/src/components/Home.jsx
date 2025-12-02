import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  Button,
  Paper,
  Dialog,
  DialogContent,
  DialogTitle,
  useTheme
} from '@mui/material';

const infoCards = [
  {
    title: '📄 What is a Resume?',
    description: `A resume is your personal marketing document. It summarizes your skills, experience, education, and accomplishments to help employers understand your professional background at a glance.

A well-crafted resume highlights your strengths and makes it easy for recruiters to see why you’re the perfect fit. It should be concise, clear, and tailored specifically to the job you’re applying for.

Whether you’re a recent graduate or an experienced professional, your resume is your first step towards landing your dream job.`,
  },
  {
    title: '🎯 Why is a Resume Important?',
    description: `A powerful resume is your ticket to job interviews. It's often your first impression — a clear, tailored, and well-formatted resume can open doors and set you apart from other candidates.

Employers often spend just seconds scanning each resume. A strong resume grabs attention and makes the recruiter want to learn more about you.

With a great resume, you can showcase your achievements, demonstrate your value, and increase your chances of progressing in the hiring process.`,
  },
  {
    title: '🛠️ How to Create a Great Resume',
    description: `Keep your resume concise, relevant, and visually clean. Highlight achievements over duties, tailor it for each role, and use action verbs. Or let Resumate’s AI do all this for you — instantly.

Use clear headings, bullet points, and consistent formatting. Avoid jargon and unnecessary details. Focus on measurable results and impact.

Remember, your resume should tell your career story in a compelling way that resonates with hiring managers.`,
  },
  {
    title: '🚀 Why Use Resumate?',
    description: `Resumate’s AI-powered resume analyzer helps you craft optimized, ATS-friendly resumes with just a few clicks. No design skills needed — just input your details, and our AI will do the formatting, writing, and structuring for you.

Get personalized tips and instant feedback to improve your resume’s effectiveness.

With Resumate, increase your chances of getting noticed and landing interviews faster than ever before.`,
  },
];

const exampleResumes = [
  {
    src: 'https://d25zcttzf44i59.cloudfront.net/it-resume-example.png',
    alt: 'IT Resume Example',
    caption: 'Clean and professional IT resume',
  },
  {
    src: 'https://s3.resume.io/cdn-cgi/image/width=544,height=480,fit=crop,gravity=top,quality=75,format=auto/uploads/local_template_image/image/389/persistent-resource/new-york-resume-templates.jpg?v=1651656959',
    alt: 'Creative Resume Template',
    caption: 'Creative and modern resume template',
  }
];

const Home = () => {
  const theme = useTheme();


  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (src) => {
    setSelectedImage(src);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  return (
    <Box>
      
      <Box
        sx={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519389950473-47ba0277781c)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '65vh',
          display: 'flex',
          alignItems: 'center',
          color: '#fff',
          py: 5,
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Welcome to Resumate — Your AI Resume Analyzer
          </Typography>
          <Typography variant="h6" color="rgba(255,255,255,0.85)">
            Resumate helps you build, analyze, and optimize resumes that get you hired faster.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mt: 4 }}
            href="/signup"
          >
            Get Started for Free
          </Button>
        </Container>
      </Box>

      
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          {infoCards.map((card, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Paper
                elevation={4}
                sx={{
                  p: 5,
                  height: '100%',
                  borderRadius: 4,
                  background: theme.palette.background.paper,
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 35px rgba(0,0,0,0.25)',
                  },
                }}
              >
                <Typography variant="h5" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
                  {card.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

     
      <Box sx={{ backgroundColor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h4" align="center" gutterBottom>
            See What a Great Resume Looks Like
          </Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
            {exampleResumes.map(({ src, alt, caption }, idx) => (
              <Grid item xs={12} sm={6} key={idx} sx={{ textAlign: 'center' }}>
                <img
                  src={src}
                  alt={alt}
                  style={{
                    width: '100%',
                    height: '350px',
                    objectFit: 'cover',
                    borderRadius: 12,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                    marginBottom: 8,
                    cursor: 'pointer',
                  }}
                  onClick={() => handleImageClick(src)}
                />
                <Typography variant="subtitle1" color="text.secondary">
                  {caption}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>

        
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogTitle>Resume Preview</DialogTitle>
          <DialogContent sx={{ textAlign: 'center' }}>
            <img
              src={selectedImage}
              alt="Enlarged Resume"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '80vh',
                borderRadius: 12,
              }}
            />
          </DialogContent>
        </Dialog>
      </Box>
    </Box>
  );
};

export default Home;