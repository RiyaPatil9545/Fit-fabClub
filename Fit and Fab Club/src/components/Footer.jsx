import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

const Footer = () => {
  return (
    <Box mt="80px" bgcolor="#fff3f4">
      <Stack gap="40px" alignItems="center" px="40px" pt="24px">
        <Stack direction="row" alignItems="center" gap="8px">
          <FitnessCenterIcon sx={{ width: '32px', height: '32px', color: '#FF2625' }} />
          <Typography fontWeight="bold" fontSize="24px" color="#FF2625">
            Fit & Fab Club
          </Typography>
        </Stack>
        <Typography variant="h5" pb="40px" mt="20px">
          Made with ❤️ by Fit and Fab Club
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer; 