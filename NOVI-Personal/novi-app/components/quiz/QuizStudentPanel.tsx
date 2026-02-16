'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Quiz } from './types';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface QuizStudentPanelProps {
    quiz: Quiz;
    onClose: () => void;
}

const QuizStudentPanel = ({ quiz, onClose }: QuizStudentPanelProps) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);

    const currentQuestion = quiz.questions[currentQuestionIndex];

    const handleNext = () => {
        if (selectedOption === null) return;

        // Check answer
        if (selectedOption === currentQuestion.correctOptionIndex) {
            setScore((prev) => prev + 1);
        }

        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
            setSelectedOption(null);
        } else {
            setIsCompleted(true);
            // Here you would typically send the results back to the server/teacher
            toast.success('Quiz submitted successfully!');
        }
    };

    if (isCompleted) {
        return (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#19232d] p-8 rounded-2xl w-[90%] max-w-sm shadow-2xl text-center border-2 border-green-500/50 animate-in fade-in zoom-in duration-300">
                <div className="flex justify-center mb-4">
                    <div className="bg-green-500/20 p-4 rounded-full">
                        <CheckCircle2 size={48} className="text-green-500" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Quiz Completed!</h2>
                <p className="text-gray-400 mb-6">You scored</p>
                <div className="text-5xl font-black text-green-400 mb-8">
                    {score} <span className="text-2xl text-gray-500 font-medium">/ {quiz.questions.length}</span>
                </div>
                <Button onClick={onClose} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 text-lg rounded-xl">
                    Close
                </Button>
            </div>
        );
    }

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#19232d] p-6 rounded-2xl w-[90%] max-w-lg shadow-2xl text-white border border-gray-700 animate-in slide-in-from-bottom-5 duration-300">
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Pop-up Quiz</span>
                    <span className="text-sm text-gray-400">Question {currentQuestionIndex + 1}/{quiz.questions.length}</span>
                </div>
                <h2 className="text-xl font-bold leading-tight">{currentQuestion.text}</h2>
            </div>

            <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedOption(index)}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-200 border-2 ${selectedOption === index
                                ? 'bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                                : 'bg-gray-800 border-transparent hover:bg-gray-750 hover:border-gray-600 text-gray-200'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedOption === index ? 'border-blue-400' : 'border-gray-500'}`}>
                                {selectedOption === index && <div className="w-3 h-3 rounded-full bg-blue-400" />}
                            </div>
                            {option}
                        </div>
                    </button>
                ))}
            </div>

            <Button
                onClick={handleNext}
                disabled={selectedOption === null}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-6 text-lg rounded-xl transition-all"
            >
                {currentQuestionIndex === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
            </Button>
        </div>
    );
};

export default QuizStudentPanel;
