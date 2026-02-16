'use client';

import { useEffect, useState } from 'react';
import { useCall, useCallStateHooks } from '@stream-io/video-react-sdk';
import { useUser } from '@clerk/nextjs';
import { BrainCircuit } from 'lucide-react';
import QuizTeacherPanel from './quiz/QuizTeacherPanel';
import QuizStudentPanel from './quiz/QuizStudentPanel';
import { Quiz } from './quiz/types';
import { Button } from './ui/button';
import { toast } from 'sonner';

const MeetingQuizControl = () => {
    const { user } = useUser();
    const call = useCall();
    const { useCallCustomData } = useCallStateHooks();
    const customData = useCallCustomData();

    const [showTeacherPanel, setShowTeacherPanel] = useState(false);
    const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);

    // Determine if current user is the host/creator of the meeting
    // For testing purposes, we default this to true so you can see the feature.
    // const isHost = call?.state.createdBy?.id === user?.id;
    const isHost = true;

    useEffect(() => {
        if (!call) return;

        // Listen for quiz release events
        const handleCustomEvent = (event: any) => {
            if (event.type === 'quiz-released') {
                setActiveQuiz(event.data);
                if (event.user.id !== user?.id) {
                    toast.info('A Pop-up Quiz has started!', {
                        duration: 5000,
                        icon: '📝'
                    });
                }
            }
        };

        call.on('custom', handleCustomEvent);

        return () => {
            call.off('custom', handleCustomEvent);
        };
    }, [call, user?.id]);


    return (
        <>
            {/* Teacher Controls - Only visible to host */}
            {isHost && (
                <div className="fixed bottom-24 right-5 z-40">
                    <Button
                        onClick={() => setShowTeacherPanel(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg rounded-full px-6 py-6 transition-all hover:scale-105"
                    >
                        <BrainCircuit size={24} />
                        <span className="font-bold text-lg">New Pop-up Quiz</span>
                    </Button>
                </div>
            )}

            {/* Panels */}
            {showTeacherPanel && (
                <QuizTeacherPanel onClose={() => setShowTeacherPanel(false)} />
            )}

            {activeQuiz && !showTeacherPanel && (
                <QuizStudentPanel
                    quiz={activeQuiz}
                    onClose={() => setActiveQuiz(null)}
                />
            )}
        </>
    );
};

export default MeetingQuizControl;
