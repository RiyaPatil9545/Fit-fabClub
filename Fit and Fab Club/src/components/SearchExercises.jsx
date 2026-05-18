import React, { useEffect, useState } from 'react';
import { Box, Typography, Container } from '@mui/material';
import HorizontalScrollbar from './HorizontalScrollbar';
import { exerciseOptions, fetchData } from '../utils/fetchData';
import { motion } from 'framer-motion';

const BodyPartSelector = ({ setExercises, bodyPart, setBodyPart }) => {
  const [bodyParts, setBodyParts] = useState(['all']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchBodyParts = async () => {
      setIsLoading(true);
      try {
        const bodyPartsData = await fetchData('https://exercisedb.p.rapidapi.com/exercises/bodyPartList', exerciseOptions);
        setBodyParts(['all', ...(Array.isArray(bodyPartsData) ? bodyPartsData : [])]);
      } catch (err) {
        setError('Failed to load body parts.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchBodyParts();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          textAlign="center"
          mb={4}
          sx={{ color: '#FF2625', letterSpacing: 1 }}
        >
          Explore Exercises by Body Part
        </Typography>
      </motion.div>
      {error && (
        <Typography color="error" textAlign="center" mb={2}>{error}</Typography>
      )}
      <Box>
        <HorizontalScrollbar data={bodyParts} bodyPart={bodyPart} setBodyPart={setBodyPart} />
      </Box>
    </Container>
  );
};

export default BodyPartSelector; 