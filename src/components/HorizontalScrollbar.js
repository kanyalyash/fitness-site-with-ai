import React from "react";
import { Box } from "@mui/material";
import BodyPart from "./BodyPart";
import ExerciseCard from "./ExerciseCard";

const HorizontalScrollbar = ({ data = [], bodyPart, setBodyPart }) => {
  return (
    <Box
      sx={{
        display: "flex",
        overflowX: "auto",
        gap: "20px",
        p: "20px",
      }}
    >
      {data.map((item) => {
        // 🧠 CASE 1: BodyPart (string)
        if (typeof item === "string") {
          return (
            <BodyPart
              key={item}
              item={item}
              bodyPart={bodyPart}
              setBodyPart={setBodyPart}
            />
          );
        }

        // 🧠 CASE 2: Exercise object
        return <ExerciseCard key={item.id} exercise={item} />;
      })}
    </Box>
  );
};

export default HorizontalScrollbar;
