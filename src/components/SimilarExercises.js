import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import ExerciseCard from "./ExerciseCard";
import HorizontalScrollbar from "./HorizontalScrollbar";

const SimilarExercises = ({
  targetMuscleExercises = [],
  equipmentExercises = [],
}) => {
  return (
    <Box sx={{ mt: { lg: "100px", xs: "50px" } }}>

      {/* 🔹 Similar by Target Muscle */}
      <Typography variant="h4" mb="33px">
        Exercises that target the same{" "}
        <span style={{ color: "#FF2625" }}>muscle group</span>
      </Typography>

      {targetMuscleExercises.length > 0 ? (
        <HorizontalScrollbar data={targetMuscleExercises} />
      ) : (
        <Typography color="gray" mb="40px">
          No similar target muscle exercises found.
        </Typography>
      )}

      {/* 🔹 Similar by Equipment */}
      <Typography variant="h4" mt="60px" mb="33px">
        Exercises that use the same{" "}
        <span style={{ color: "#FF2625" }}>equipment</span>
      </Typography>

      {equipmentExercises.length > 0 ? (
        <HorizontalScrollbar data={equipmentExercises} />
      ) : (
        <Typography color="gray">
          No similar equipment exercises found.
        </Typography>
      )}
    </Box>
  );
};

export default SimilarExercises;
