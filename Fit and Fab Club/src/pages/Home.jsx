import React, { useState, useEffect } from 'react';
import { Box, Typography, Container, Button, Grid } from '@mui/material';
import BodyPartSelector from '../components/SearchExercises';
import Exercises from '../components/Exercises';
import { exerciseOptions, fetchData } from '../utils/fetchData';
import { motion } from 'framer-motion';
import HomeHeroImage from '../assets/images/home-hero.jpg';

const Home = () => {
  const [exercises, setExercises] = useState([]);
  const [bodyPart, setBodyPart] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExercisesData = async () => {
      try {
        const exercisesData = await fetchData(
          'https://exercisedb.p.rapidapi.com/exercises',
          exerciseOptions
        );
        setExercises(exercisesData);
      } catch (error) {
        console.error('Error fetching initial exercises:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExercisesData();
  }, []);

  const handleReadMore = () => {
    const selector = document.getElementById('body-part-selector');
    if (selector) {
      selector.scrollIntoView({ behavior: 'smooth' });
    }
  };
 
  return (
    <Box sx={{ minHeight: '100vh', background: '#181818', fontFamily: 'Montserrat, sans-serif' }}>
      {/* Hero Section */}
      <Box
        sx={{
          width: '100%',
          minHeight: { xs: 420, md: 640 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pt: { xs: 10, md: 14 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container alignItems="center" spacing={4}>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <Typography
                  variant="h2"
                  fontWeight={900}
                  sx={{
                    color: '#fff',
                    letterSpacing: 1,
                    fontSize: { xs: '2.2rem', md: '3.2rem' },
                    fontFamily: 'Montserrat, sans-serif',
                    mb: 1.5,
                  }}
                >
                  Train with Purpose. Transform with Power.
                </Typography>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: '#fff',
                      fontWeight: 500,
                      fontSize: { xs: '1.1rem', md: '1.4rem' },
                      letterSpacing: 0.5,
                      opacity: 0.95,
                      fontFamily: 'Montserrat, sans-serif',
                      mb: 3,
                    }}
                  >
                    Your Journey to Fitness Starts Here
                  </Typography>
                </motion.div>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleReadMore}
                  sx={{
                    borderColor: '#FF2625',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    px: 4,
                    py: 1.5,
                    borderRadius: 0,
                    textTransform: 'none',
                    letterSpacing: 1,
                    mb: 2,
                    '&:hover': {
                      background: '#FF2625',
                      color: '#fff',
                      borderColor: '#FF2625',
                    },
                  }}
                >
                  Explore
                </Button>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                  <Box sx={{ width: 40, height: 4, bgcolor: '#fff', borderRadius: 2 }} />
                  <Box sx={{ width: 20, height: 4, bgcolor: '#FF2625', borderRadius: 2 }} />
                  <Box sx={{ width: 10, height: 4, bgcolor: '#fff', borderRadius: 2 }} />
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
              <motion.img
                src={HomeHeroImage}
                alt="Fitness Hero"
                style={{
                  width: '100%',
                  maxWidth: 420,
                  borderRadius: 12,
                  filter: 'grayscale(1) contrast(1.1)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
      {/* Body part selector and exercises section */}
      <Box id="body-part-selector" sx={{ background: '#f8f9fb', pt: 6, pb: 6 }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <BodyPartSelector 
              setExercises={setExercises} 
              bodyPart={bodyPart} 
              setBodyPart={setBodyPart} 
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Exercises 
              exercises={exercises} 
              setExercises={setExercises} 
              bodyPart={bodyPart}
              isLoading={isLoading} 
            />
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 