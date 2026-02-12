import React, { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import QuizModal from '../components/Quiz/QuizModal';

const StudentSession = () => {
  const { on } = useSocket('http://localhost:3000');
  const [activeQuiz, setActiveQuiz] = useState(null);

  useEffect(() => {
    // Listener for teacher releasing the quiz 
    on('release-quiz', (quizData) => {
      setActiveQuiz(quizData);
    });
  }, [on]);

  return (
    <div className="relative h-screen bg-slate-900">
      {/* Meeting Video UI */}
      <div className="flex items-center justify-center h-full">
        <p className="text-white text-xl">Live Session in Progress...</p>
      </div>

      {/* Pop-up Quiz Triggered by Teacher or Low Attention [cite: 161-163] */}
      {activeQuiz && (
        <QuizModal 
          quiz={activeQuiz} 
          onClose={() => setActiveQuiz(null)} 
        />
      )}
    </div>
  );
};

export default StudentSession;