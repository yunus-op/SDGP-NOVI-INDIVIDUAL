import React from 'react';

const QuizPreview = ({ questions, onRelease, onCancel }) => {
  return (
    <div className="p-6 bg-white border rounded-xl shadow-lg">
      <h3 className="text-lg font-bold mb-4">Preview Scanned Quiz</h3>
      <div className="space-y-4 max-h-60 overflow-y-auto mb-6">
        {questions.map((q, idx) => (
          <div key={idx} className="p-3 bg-gray-50 rounded border">
            <p className="font-medium">Q{idx + 1}: {q.questionText}</p>
            <ul className="text-sm text-gray-600 mt-2">
              {q.options.map((opt, i) => <li key={i}>• {opt}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={onRelease} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
          Release to Students
        </button>
        <button onClick={onCancel} className="px-4 py-2 border rounded-lg">Cancel</button>
      </div>
    </div>
  );
};

export default QuizPreview;