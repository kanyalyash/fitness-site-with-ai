import React from "react";
import { Box, Stack, Typography } from "@mui/material";

const ExerciseVideos = ({ exerciseVideos = [], name }) => {
  if (!exerciseVideos.length) {
    return (
      <Typography
        variant="h6"
        sx={{ mt: "40px", textAlign: "center", color: "gray" }}
      >
        No exercise videos available.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: { lg: "200px", xs: "40px" } }} p="20px">
      <Typography variant="h3" mb="33px">
        Watch <span style={{ color: "#FF2625" }}>{name}</span> exercise videos
      </Typography>

      <Stack
        direction="row"
        gap="30px"
        flexWrap="wrap"
        justifyContent="center"
      >
        {exerciseVideos.slice(0, 3).map((video) => (
          <a
            key={video.id.videoId}
            href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
            target="_blank"
            rel="noreferrer"
            className="exercise-video"
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
            />
            <Typography variant="h6">
              {video.snippet.title}
            </Typography>
            <Typography variant="caption">
              {video.snippet.channelTitle}
            </Typography>
          </a>
        ))}
      </Stack>
    </Box>
  );
};

export default ExerciseVideos;
