// src/utils/aiCoach.js

export async function askAIFitnessCoach(userQuestion) {
    try {
      const response = await fetch('http://localhost:5000/ask-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });
  
      if (!response.ok) {
        throw new Error('Backend AI request failed');
      }
  
      const data = await response.json();
      return data.answer;
    } catch (error) {
      console.error('AI Coach Error:', error);
      return 'Sorry, the AI coach is currently unavailable. Please try again later.';
    }
  }
  