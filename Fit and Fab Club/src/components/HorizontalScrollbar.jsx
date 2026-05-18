import React from 'react';
import { Box, Grid, Card, Typography, Container } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import AirlineSeatReclineExtraIcon from '@mui/icons-material/AirlineSeatReclineExtra';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import SportsHandballIcon from '@mui/icons-material/SportsHandball';
import { motion } from 'framer-motion';

const bodyPartIcons = {
  all: <FitnessCenterIcon fontSize="large" sx={{ color: '#FF2625' }} />,
  back: <AirlineSeatReclineExtraIcon fontSize="large" sx={{ color: '#4299E1' }} />,
  cardio: <DirectionsRunIcon fontSize="large" sx={{ color: '#FF6B6B' }} />,
  chest: <AccessibilityNewIcon fontSize="large" sx={{ color: '#FFB347' }} />,
  lower_arms: <SportsHandballIcon fontSize="large" sx={{ color: '#48BB78' }} />,
  lower_legs: <SelfImprovementIcon fontSize="large" sx={{ color: '#A259FF' }} />,
  neck: <AccessibilityNewIcon fontSize="large" sx={{ color: '#F687B3' }} />,
  shoulders: <FitnessCenterIcon fontSize="large" sx={{ color: '#FF2625' }} />,
  upper_arms: <SportsHandballIcon fontSize="large" sx={{ color: '#4299E1' }} />,
  upper_legs: <SelfImprovementIcon fontSize="large" sx={{ color: '#FF6B6B' }} />,
  waist: <AccessibilityNewIcon fontSize="large" sx={{ color: '#48BB78' }} />,
};

const bodyPartColors = {
  all: '#FFF5F5',
  back: '#E3F2FD',
  cardio: '#FFF0F0',
  chest: '#FFF8E1',
  lower_arms: '#E6FFFA',
  lower_legs: '#F3E8FF',
  neck: '#FFF0F6',
  shoulders: '#FFF5F5',
  upper_arms: '#E3F2FD',
  upper_legs: '#FFF0F0',
  waist: '#E6FFFA',
};

const BodyPart = ({ item, setBodyPart, bodyPart: selected }) => (
  <motion.div
    whileHover={{ scale: 1.07, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Card
      onClick={() => {
        setBodyPart(item);
        window.scrollTo({ top: 1800, behavior: 'smooth' });
      }}
      sx={{
        cursor: 'pointer',
        backgroundColor: selected === item ? '#FF2625' : (bodyPartColors[item] || '#fff'),
        color: selected === item ? '#fff' : '#222',
        borderRadius: 3,
        textAlign: 'center',
        p: 3,
        minHeight: '150px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        border: selected === item ? '2px solid #FF2625' : '2px solid transparent',
        transition: 'all 0.3s cubic-bezier(.4,2,.6,1)',
        '&:hover': {
          backgroundColor: selected === item ? '#FF2625' : '#FFE5E5',
        },
      }}
    >
      {bodyPartIcons[item] || <FitnessCenterIcon fontSize="large" sx={{ color: '#FF2625' }} />}
      <Typography 
        variant="h6" 
        sx={{ 
          textTransform: 'capitalize',
          fontWeight: 'bold',
          mt: 1,
          fontSize: '1.1rem',
          letterSpacing: 1
        }}
      >
        {typeof item === 'string' ? item.replace('_', ' ') : ''}
      </Typography>
    </Card>
  </motion.div>
);

const HorizontalScrollbar = ({ data, bodyPart, setBodyPart }) => {
  return (
    <Container maxWidth="lg">
      <Grid container spacing={3} justifyContent="center">
        {data.map((item, idx) => (
          <Grid item xs={6} sm={4} md={3} key={typeof item === 'string' ? item : idx}>
            <BodyPart 
              item={item} 
              bodyPart={bodyPart} 
              setBodyPart={setBodyPart} 
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default HorizontalScrollbar; 