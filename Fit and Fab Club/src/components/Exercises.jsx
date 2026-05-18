import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Pagination, Container } from '@mui/material';
import { exerciseOptions, fetchData } from '../utils/fetchData';
import ExerciseCard from './ExerciseCard';
import Loader from './Loader';

const Exercises = ({ exercises, setExercises, bodyPart, isLoading: parentIsLoading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const exercisesPerPage = 9;

  const indexOfLastExercise = currentPage * exercisesPerPage;
  const indexOfFirstExercise = indexOfLastExercise - exercisesPerPage;
  const currentExercises = Array.isArray(exercises) 
    ? exercises.slice(indexOfFirstExercise, indexOfLastExercise) 
    : [];

  const paginate = (e, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 1800, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchExercisesData = async () => {
      if (bodyPart === 'all' && exercises.length > 0) return;
      
      setIsLoading(true);
      try {
        const exercisesData = await fetchData(
          bodyPart === 'all'
            ? 'https://exercisedb.p.rapidapi.com/exercises'
            : `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${bodyPart}`,
          exerciseOptions
        );
        setExercises(exercisesData);
      } catch (error) {
        console.error('Error fetching exercises:', error);
        setExercises([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (bodyPart !== 'all') {
      fetchExercisesData();
    }
  }, [bodyPart, setExercises, exercises.length]);

  if (isLoading || parentIsLoading) {
    return (
      <Box id="exercises" sx={{ mt: { lg: '110px' } }} mt="50px" p="20px" display="flex" justifyContent="center">
        <Loader />
      </Box>
    );
  }

  if (!Array.isArray(exercises) || exercises.length === 0) {
    return (
      <Container maxWidth="lg">
        <Box id="exercises" sx={{ mt: { lg: '110px' } }} mt="50px" p="20px">
          <Typography variant="h4" textAlign="center" color="text.secondary" sx={{
            backgroundColor: '#f5f5f5',
            padding: 3,
            borderRadius: 2,
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            No exercises found. Try searching for different exercises or selecting a body part.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box id="exercises" sx={{ mt: { lg: '110px' } }} mt="50px" p="20px">
        <Typography variant="h4" mb={4} textAlign="center" fontWeight="bold" sx={{
          color: '#2D3748',
          borderBottom: '3px solid #FF2625',
          paddingBottom: '10px',
          display: 'inline-block'
        }}>
          Showing Results ({exercises.length} exercises)
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {currentExercises.map((exercise, index) => (
            <Grid item xs={12} sm={6} md={4} key={exercise.id || index}>
              <ExerciseCard exercise={exercise} />
            </Grid>
          ))}
        </Grid>

        {exercises.length > exercisesPerPage && (
          <Box mt={5} display="flex" justifyContent="center">
            <Pagination
              color="primary"
              shape="rounded"
              defaultPage={1}
              count={Math.ceil(exercises.length / exercisesPerPage)}
              page={currentPage}
              onChange={paginate}
              size="large"
              sx={{
                '& .MuiPaginationItem-root': {
                  color: '#FF2625',
                  '&.Mui-selected': {
                    backgroundColor: '#FF2625',
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: '#FF2625',
                    }
                  }
                }
              }}
            />
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Exercises; 