// pages/teacher-session.tsx
import socket from '../utils/socket-client';

export default function TeacherSession() {
  const releaseQuiz = (quizData) => {
    // Send event to all students in the room [cite: 38]
    socket.emit('release-quiz', {
      roomId: 'session-123',
      quiz: quizData
    });
  };

  return (
    <div>
      <AttentionMeter /> {/* Visual status: Green/Yellow/Red [cite: 180] */}
      <button onClick={() => releaseQuiz(currentQuiz)}>Release Pop Quiz</button>
    </div>
  );
}