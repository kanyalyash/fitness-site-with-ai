import React from 'react';
import { Box, Stack, Typography, Button } from '@mui/material';
import HeroBannerImage from "../assets/images/hero-boy.jpeg";// SAME image you already use

const HeroBanner = () => {
  return (
    <Box
      sx={{
        mt: { lg: '80px', xs: '50px' },
        ml: { sm: '50px' },
        position: 'relative',
        pb: { lg: '160px', xs: '120px' }, // ✅ space so AI section is never covered
        overflow: 'hidden', // ✅ prevents weird cropping
      }}
    >
      <Typography color="#FF2625" fontWeight="600" fontSize="26px">
        Fitness Club
      </Typography>

      <Typography
        fontWeight={700}
        sx={{ fontSize: { lg: '44px', xs: '40px' } }}
        mb="23px"
        mt="30px"
      >
        Sweat, Smile <br />
        And Repeat
      </Typography>

      <Typography fontSize="22px" lineHeight="35px" mb={4}>
        Check out the most effective exercises
      </Typography>

      <Button
        variant="contained"
        color="error"
        href="#exercises"
        sx={{ padding: '10px' }}
      >
        Explore Exercises
      </Button>

      {/* HERO IMAGE – SAME BOY IMAGE, FIXED POSITION */}
      <Box
        component="img"
        src={HeroBannerImage}
        alt="hero-banner"
        sx={{
          position: 'absolute',
          right: { lg: '40px', xs: '0px' },
          top: { lg: '-20px', xs: '20px' }, // ✅ moved UP but NOT cropped
          width: { lg: '520px', xs: '100%' },
          height: 'auto',
          objectFit: 'contain', // ✅ THIS prevents head cut
          zIndex: -1,
        }}
      />

      {/* BACKGROUND TEXT */}
      <Typography
        fontWeight={600}
        color="#FF2625"
        sx={{
          opacity: 0.1,
          display: { lg: 'block', xs: 'none' },
          fontSize: '200px',
        }}
      >
        Exercise
      </Typography>
    </Box>
  );
};

export default HeroBanner;
