import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Exercises', to: '/#exercises' },
];

const Navbar = () => {
  const location = useLocation();
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: '#fff',
        color: '#181818',
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        zIndex: 1201,
        borderBottom: '1px solid #ececec',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 64, px: { xs: 1, md: 4 } }}>
        <Box display="flex" alignItems="center" gap={1.2}>
          <FitnessCenterIcon sx={{ color: '#181818', fontSize: 28, mb: '2px' }} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h5"
              sx={{
                color: '#181818',
                fontWeight: 800,
                fontFamily: 'Montserrat, sans-serif',
                letterSpacing: 0.5,
                fontSize: { xs: '1.2rem', md: '1.7rem' },
                lineHeight: 1.1,
                textShadow: 'none',
                display: 'flex',
                alignItems: 'center',
                background: 'transparent',
              }}
            >
              Fit <Box component="span" sx={{ color: '#FF2625', mx: 0.5, background: 'transparent' }}>&amp;</Box> Fab Club
            </Typography>
          </motion.div>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            component={Link}
            to="/"
            sx={{
              color: location.pathname === '/' ? '#FF2625' : '#181818',
              fontWeight: 700,
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '1.1rem',
              px: 2,
              borderRadius: 0,
              borderBottom: location.pathname === '/' ? '2px solid #FF2625' : '2px solid transparent',
              '&:hover': {
                color: '#FF2625',
                background: 'transparent',
                borderBottom: '2px solid #FF2625',
              },
              transition: 'all 0.2s',
            }}
          >
            Home
          </Button>
          <Button
            component={Link}
            to="/#exercises"
            sx={{
              color: '#181818',
              fontWeight: 700,
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '1.1rem',
              px: 2,
              borderRadius: 0,
              borderBottom: '2px solid transparent',
              '&:hover': {
                color: '#FF2625',
                background: 'transparent',
                borderBottom: '2px solid #FF2625',
              },
              transition: 'all 0.2s',
            }}
            onClick={() => {
              const exercisesElement = document.getElementById('exercises');
              if (exercisesElement) {
                exercisesElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Exercises
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 