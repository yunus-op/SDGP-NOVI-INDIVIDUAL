import { useState } from 'react';

export default function QuizUploader({ onQuizReady }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const formData = new FormData();
    formData.append('document', file);

    try {
      // API call to the Python ML Backend
      const response = await fetch('http://localhost:8000/api/process-document', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error("Invalid file format"); [cite: 38]
      
      const questions = await response.json();
      onQuizReady(questions); // Passes data to the Preview component
    } catch (err) {
      alert(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-4 border-dashed border-2 rounded-lg text-center">
      <input type="file" id="quiz-upload" hidden onChange={handleUpload} />
      <label htmlFor="quiz-upload" className="cursor-pointer">
        {isProcessing ? "ML Model Analyzing..." : "Upload Lecture/Lesson Document"}
      </label>
    </div>
  );
}