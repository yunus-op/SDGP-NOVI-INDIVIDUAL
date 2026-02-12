import { useState, useEffect } from 'react';
import socket from '../../utils/socket-client';

export default function QuizModal() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  useEffect(() => {
    // Listens for the 'release-quiz' event from the teacher via WebSocket
    socket.on('release-quiz', (quizData) => {
      setActiveQuiz(quizData); // Activates the pop-up instantly
    });
  }, []);

  if (!activeQuiz) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl max-w-md w-full shadow-2xl">
        <h2 className="text-xl font-bold mb-4">Quick Pop-up Quiz!</h2>
        <p className="mb-6">{activeQuiz.questionText}</p>
        
        {/* Kahoot-style options [cite: 4, 5] */}
        <div className="grid grid-cols-2 gap-4">
          {activeQuiz.options.map((option, idx) => (
            <button 
              key={idx}
              className="p-4 bg-blue-100 hover:bg-blue-200 rounded-lg font-medium"
              [cite_start]onClick={() => { /* Logic to submit & generate distraction report [cite: 46] */ }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}