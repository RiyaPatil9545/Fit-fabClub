import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';

const HeroBanner = ({ onExplore }) => {
  return (
    <Box
      sx={{
        mt: { lg: '100px', xs: '70px' },
        ml: { sm: '50px' },
        position: 'relative',
        p: '20px',
        background: 'linear-gradient(135deg, #FF2625 0%, #FF6B6B 100%)',
        borderRadius: { lg: '0 0 50px 50px', xs: '0 0 30px 30px' },
        color: '#fff',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            gap: 4,
            py: { lg: 8, xs: 4 }
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              color="white"
              fontWeight="600"
              fontSize="26px"
              mb={3}
            >
              Fit & Fab Club
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Typography
              fontWeight={700}
              sx={{
                fontSize: { lg: '44px', xs: '32px' },
                mb: 3
              }}
            >
              Sweat, Smile <br /> And Repeat
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Typography
              fontSize="22px"
              lineHeight="35px"
              mb={4}
            >
              Check out the most effective exercises
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              variant="contained"
              onClick={onExplore}
              sx={{
                backgroundColor: 'white',
                color: '#FF2625',
                padding: '15px 30px',
                fontSize: '16px',
                fontWeight: 'bold',
                borderRadius: '30px',
                textTransform: 'none',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                },
                transition: 'all 0.3s ease'
              }}
            >
              Explore Exercises
            </Button>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroBanner; 