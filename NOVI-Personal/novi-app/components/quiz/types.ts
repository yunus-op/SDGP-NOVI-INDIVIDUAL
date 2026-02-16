export interface Question {
    id: string;
    text: string;
    options: string[];
    correctOptionIndex: number;
}

export interface Quiz {
    id: string;
    title: string;
    questions: Question[];
}

export interface QuizResult {
    studentId: string;
    score: number;
    totalQuestions: number;
}
