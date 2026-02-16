import { Quiz } from "./types";

export const generateQuizFromDocument = async (file: File): Promise<Quiz> => {
    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock quiz data
    return {
        id: crypto.randomUUID(),
        title: "Pop-up Quiz: " + file.name,
        questions: [
            {
                id: "q1",
                text: "What is the main topic of the uploaded document?",
                options: ["Physics", "Chemistry", "Biology", "History"],
                correctOptionIndex: 0,
            },
            {
                id: "q2",
                text: "Which concept was emphasized in the introduction?",
                options: ["Gravity", "Thermodynamics", "Photosynthesis", "The Renaissance"],
                correctOptionIndex: 1,
            },
            {
                id: "q3",
                text: "True or False: The conclusion supports the hypothesis.",
                options: ["True", "False"],
                correctOptionIndex: 0,
            },
        ],
    };
};
