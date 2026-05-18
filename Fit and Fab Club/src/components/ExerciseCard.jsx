import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardMedia, Typography, Chip, Box } from '@mui/material';

const ExerciseCard = ({ exercise }) => {
  return (
    <Link 
      to={`/exercise/${exercise.id}`}
      style={{ 
        textDecoration: 'none',
        transition: 'transform 0.3s ease',
        display: 'block',
        '&:hover': {
          transform: 'scale(1.02)'
        }
      }}
    >
      <Card sx={{ 
        maxWidth: 345,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        '&:hover': {
          boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
          transform: 'translateY(-4px)'
        },
        transition: 'all 0.3s ease'
      }}>
        <CardMedia
          component="img"
          height="200"
          image={exercise.gifUrl}
          alt={exercise.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1, p: 2 }}>
          <Typography gutterBottom variant="h6" component="div" sx={{
            fontWeight: 'bold',
            color: '#2D3748',
            textTransform: 'capitalize'
          }}>
            {exercise.name}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            <Chip
              label={exercise.bodyPart}
              sx={{
                backgroundColor: '#FF2625',
                color: '#fff',
                fontWeight: 'bold'
              }}
              size="small"
            />
            <Chip
              label={exercise.target}
              sx={{
                backgroundColor: '#4299E1',
                color: '#fff',
                fontWeight: 'bold'
              }}
              size="small"
            />
            <Chip
              label={exercise.equipment}
              sx={{
                backgroundColor: '#48BB78',
                color: '#fff',
                fontWeight: 'bold'
              }}
              size="small"
            />
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 1
          }}>
            Target: {exercise.target}<br />
            Equipment: {exercise.equipment}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ExerciseCard; 