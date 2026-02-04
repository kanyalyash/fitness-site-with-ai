import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import Detail from "../components/Detail";
import ExerciseVideos from "../components/ExerciseVideos";
import SimilarExercises from "../components/SimilarExercises";
import Loader from "../components/Loader";

import { fetchData, exerciseOptions } from "../utils/fetchData";
import { fetchYouTubeVideos } from "../utils/youtubeApi";

const ExerciseDetail = () => {
  const { id } = useParams();

  const [exerciseDetail, setExerciseDetail] = useState({});
  const [exerciseVideos, setExerciseVideos] = useState([]);
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([]);
  const [equipmentExercises, setEquipmentExercises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExerciseData = async () => {
      try {
        setLoading(true);

        // 1️⃣ Exercise details
        const exerciseDetailData = await fetchData(
          `https://exercisedb.p.rapidapi.com/exercises/exercise/${id}`,
          exerciseOptions
        );

        setExerciseDetail(exerciseDetailData);

        if (!exerciseDetailData?.name) {
          setLoading(false);
          return;
        }

        // 2️⃣ YouTube videos (OFFICIAL API)
        const ytVideos = await fetchYouTubeVideos(
          `${exerciseDetailData.name} exercise`
        );

        setExerciseVideos(ytVideos || []);

        // 3️⃣ Similar exercises
        const targetData = await fetchData(
          `https://exercisedb.p.rapidapi.com/exercises/target/${exerciseDetailData.target}`,
          exerciseOptions
        );

        setTargetMuscleExercises(targetData || []);

        const equipmentData = await fetchData(
          `https://exercisedb.p.rapidapi.com/exercises/equipment/${exerciseDetailData.equipment}`,
          exerciseOptions
        );

        setEquipmentExercises(equipmentData || []);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExerciseData();
  }, [id]);

  if (loading) return <Loader />;

  if (!exerciseDetail?.id) {
    return (
      <Typography sx={{ mt: "100px", textAlign: "center" }} variant="h5">
        Exercise not found.
      </Typography>
    );
  }

  return (
    <Box>
      <Detail exerciseDetail={exerciseDetail} />

      <ExerciseVideos
        exerciseVideos={exerciseVideos}
        name={exerciseDetail.name}
      />

      <SimilarExercises
        targetMuscleExercises={targetMuscleExercises}
        equipmentExercises={equipmentExercises}
      />
    </Box>
  );
};

export default ExerciseDetail;
