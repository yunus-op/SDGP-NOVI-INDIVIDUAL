'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { generateQuizFromDocument } from './QuizService';
import { Quiz } from './types';
import { Loader2, Upload, Send } from 'lucide-react';
import { useCall } from '@stream-io/video-react-sdk';

const QuizTeacherPanel = ({ onClose }: { onClose: () => void }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedQuiz, setGeneratedQuiz] = useState<Quiz | null>(null);
    const call = useCall();

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsGenerating(true);
        try {
            const quiz = await generateQuizFromDocument(file);
            setGeneratedQuiz(quiz);
            toast.success('Quiz generated successfully!');
        } catch (error) {
            toast.error('Failed to generate quiz.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleReleaseQuiz = async () => {
        if (!generatedQuiz || !call) return;

        try {
            await call.sendCustomEvent({
                type: 'quiz-released',
                data: generatedQuiz,
            });
            toast.success('Quiz released to students!');
            onClose();
        } catch (error) {
            console.error(error);
            toast.error('Failed to release quiz.');
        }
    };

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#19232d] p-6 rounded-2xl w-[90%] max-w-md shadow-2xl text-white border border-gray-700">
            <div className='flex justify-between items-center mb-4'>
                <h2 className="text-xl font-bold">Pop-up Quiz Manager</h2>
                <button onClick={onClose} className='text-gray-400 hover:text-white'>✕</button>
            </div>

            {!generatedQuiz ? (
                <div className="flex flex-col items-center gap-4 py-8 border-2 border-dashed border-gray-600 rounded-xl bg-gray-900/50">
                    <Upload size={48} className="text-blue-500" />
                    <p className="text-gray-300">Upload lecture notes/slides to generate quiz</p>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="quiz-file-upload"
                    />
                    <label
                        htmlFor="quiz-file-upload"
                        className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
                    >
                        {isGenerating ? <Loader2 className='animate-spin' /> : 'Select Document'}
                    </label>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg text-blue-400">{generatedQuiz.title}</h3>
                        <p className="text-sm text-gray-400">{generatedQuiz.questions.length} questions generated</p>
                    </div>

                    <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                        {generatedQuiz.questions.map((q, i) => (
                            <div key={q.id} className='bg-gray-900 p-3 rounded text-sm'>
                                <span className='font-bold text-gray-500 mr-2'>Q{i + 1}:</span>
                                {q.text}
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2 pt-4">
                        <Button
                            onClick={() => setGeneratedQuiz(null)}
                            variant="outline"
                            className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                        >
                            Discard
                        </Button>
                        <Button
                            onClick={handleReleaseQuiz}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2"
                        >
                            <Send size={16} /> Release to Students
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizTeacherPanel;
