// AI workout recommendation
export function recommendWorkout(goal, level) {
    if (goal === "weight_loss" && level === "beginner") {
      return {
        plan: "Brisk walk + bodyweight squats",
        duration: "30 minutes",
        frequency: "5 days/week"
      };
    }
  
    if (goal === "muscle_gain" && level === "beginner") {
      return {
        plan: "Push-ups, squats, planks",
        duration: "45 minutes",
        frequency: "4 days/week"
      };
    }
  
    return {
      plan: "Mixed cardio and strength",
      duration: "40 minutes",
      frequency: "4 days/week"
    };
  }
  
  // AI fitness feedback
  export function generateFitnessFeedback(daysWorkedOut) {
    if (daysWorkedOut >= 5) {
      return "Excellent consistency! Consider increasing intensity.";
    }
    if (daysWorkedOut >= 3) {
      return "Good progress! Stay consistent.";
    }
    return "Aalsi Bhosdika";
  }
  
  // AI smart validation (NEW)
  export function validateFitnessInput({ goal, level, daysWorkedOut }) {
    if (!goal || !level) {
      return "Please select both fitness goal and experience level.";
    }
  
    if (daysWorkedOut > 7) {
      return "You can’t work out more than 7 days in a week.";
    }
  
    if (daysWorkedOut < 0) {
      return "Workout days cannot be negative.";
    }
  
    if (level === "beginner" && daysWorkedOut > 5) {
      return "For beginners, 3–5 workout days are usually optimal.";
    }
  
    return null; // valid input
  }
  