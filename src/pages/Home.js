import React, { useState } from 'react';
import {
  Box,
  Typography,
  MenuItem,
  Select,
  Paper,
  TextField
} from '@mui/material';

import SearchExercises from '../components/SearchExercises';
import HeroBanner from '../components/HeroBanner';
import Exercises from '../components/Exercises';

// Rule-based AI
import {
  recommendWorkout,
  generateFitnessFeedback,
  validateFitnessInput
} from '../utils/aiLogic';

// LLM-based AI
import { askAIFitnessCoach } from '../utils/aiCoach';

const Home = () => {
  const [bodyPart, setBodyPart] = useState('all');
  const [exercises, setExercises] = useState([]);

  // Rule-based AI states
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [daysWorkedOut, setDaysWorkedOut] = useState('');
  const [aiFeedback, setAiFeedback] = useState('');
  const [aiError, setAiError] = useState('');

  // LLM AI states
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleGeneratePlan = () => {
    const error = validateFitnessInput({ goal, level });
    if (error) {
      setAiError(error);
      return;
    }

    setAiError('');
    const recommendation = recommendWorkout(goal, level);
    setAiSuggestion(recommendation);
  };

  const handleGenerateFeedback = () => {
    const error = validateFitnessInput({
      goal,
      level,
      daysWorkedOut: Number(daysWorkedOut)
    });

    if (error) {
      setAiError(error);
      return;
    }

    setAiError('');
    const feedback = generateFitnessFeedback(Number(daysWorkedOut));
    setAiFeedback(feedback);
  };

  const handleAskAICoach = async () => {
    if (!aiQuestion.trim()) return;

    setAiLoading(true);
    setAiAnswer('');

    const response = await askAIFitnessCoach(aiQuestion);
    setAiAnswer(response);

    setAiLoading(false);
  };

  return (
    <Box>
      <HeroBanner />

      {/* AI SECTION */}
      <Box sx={{ mt: 4, px: 3 }}>
        {/* Rule-based AI Recommendation */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" mb={2}>
            AI Workout Recommendation
          </Typography>

          {aiError && (
            <Typography sx={{ color: 'red', mb: 2 }}>
              {aiError}
            </Typography>
          )}

          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              displayEmpty
              fullWidth
            >
              <MenuItem value="" disabled>Select Goal</MenuItem>
              <MenuItem value="weight_loss">Weight Loss</MenuItem>
              <MenuItem value="muscle_gain">Muscle Gain</MenuItem>
            </Select>

            <Select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              displayEmpty
              fullWidth
            >
              <MenuItem value="" disabled>Select Level</MenuItem>
              <MenuItem value="beginner">Beginner</MenuItem>
              <MenuItem value="intermediate">Intermediate</MenuItem>
            </Select>
          </Box>

          <Typography
            sx={{ cursor: 'pointer', color: '#FF2625' }}
            onClick={handleGeneratePlan}
          >
            Generate AI Plan
          </Typography>

          {aiSuggestion && (
            <Box sx={{ mt: 2 }}>
              <Typography><strong>Plan:</strong> {aiSuggestion.plan}</Typography>
              <Typography><strong>Duration:</strong> {aiSuggestion.duration}</Typography>
              <Typography><strong>Frequency:</strong> {aiSuggestion.frequency}</Typography>
            </Box>
          )}
        </Paper>

        {/* Rule-based AI Feedback */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" mb={2}>
            AI Fitness Feedback
          </Typography>

          <TextField
            type="number"
            label="Days worked out this week"
            fullWidth
            value={daysWorkedOut}
            onChange={(e) => setDaysWorkedOut(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Typography
            sx={{ cursor: 'pointer', color: '#FF2625' }}
            onClick={handleGenerateFeedback}
          >
            Get AI Feedback
          </Typography>

          {aiFeedback && (
            <Typography sx={{ mt: 2 }}>
              {aiFeedback}
            </Typography>
          )}
        </Paper>

        {/* REAL LLM AI FITNESS COACH */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" mb={2}>
            AI Fitness Coach (Ask Anything)
          </Typography>

          <TextField
            label="Ask the AI Fitness Coach"
            placeholder="e.g. I am a beginner, want fat loss, gym 4 days a week"
            multiline
            rows={3}
            fullWidth
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Typography
            sx={{ cursor: 'pointer', color: '#FF2625', mb: 2 }}
            onClick={handleAskAICoach}
          >
            {aiLoading ? 'Asking AI...' : 'Ask AI Coach'}
          </Typography>

          {aiAnswer && (
            <Paper elevation={1} sx={{ p: 2, backgroundColor: '#fafafa' }}>
              <Typography>{aiAnswer}</Typography>
            </Paper>
          )}
        </Paper>
      </Box>

      {/* Existing App Features */}
      <SearchExercises
        setExercises={setExercises}
        bodyPart={bodyPart}
        setBodyPart={setBodyPart}
      />

      <Exercises
        exercises={exercises}
        setExercises={setExercises}
        bodyPart={bodyPart}
      />
    </Box>
  );
};

export default Home;
