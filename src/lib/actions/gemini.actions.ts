"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import Question from "@/lib/models/Question";
import Exam from "@/lib/models/Exam";
import Result from "@/lib/models/Result";
import connectDB from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function generateQuestions(examId: string, topic: string, count: number, type: "mcq" | "descriptive", difficulty: string, marks?: number) {
    try {
        if (!process.env.GOOGLE_API_KEY) {
            return { success: false, error: "GOOGLE_API_KEY is not set in environment variables" };
        }

        const exam = await Exam.findById(examId);
        if (!exam) return { success: false, error: "Exam not found" };

        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const marksPerQuestion = marks ?? (type === "mcq" ? exam.mcqMarks : exam.descriptiveMarks);
        let prompt = `Generate ${count} ${difficulty} level ${type} questions about "${topic}". verify the questions are correct and have a single correct answer.`;

        if (type === "mcq") {
            prompt += ` Output strictly in JSON format as an array of objects with the following structure:
            [
                {
                    "text": "Question text here",
                    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
                    "correctOption": 0, // index of correct option (0-3)
                    "marks": ${marksPerQuestion}
                }
            ]
            Do not include markdown code blocks (like \`\`\`json), just the raw JSON array.`;
        } else {
            prompt += ` Output strictly in JSON format as an array of objects with the following structure:
            [
                {
                    "text": "Question text here",
                    "marks": ${marksPerQuestion},
                    "correctAnswerText": "Key points expected in the answer"
                }
            ]
            Do not include markdown code blocks, just the raw JSON array.`;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // Clean up markdown if present
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const questionsData = JSON.parse(text);

        await connectDB();

        const createdQuestions = [];
        for (const qData of questionsData) {
            const newQuestion = await Question.create({
                ...qData,
                type,
                examId,
                createdBy: "AI_GENERATED"
            });
            createdQuestions.push(newQuestion._id);
        }

        await Exam.findByIdAndUpdate(examId, {
            $push: { questions: { $each: createdQuestions } }
        });

        revalidatePath(`/dashboard/teacher/exams/${examId}`);
        return { success: true, count: createdQuestions.length };

    } catch (error: any) {
        console.error("Error generating questions:", error);
        return { success: false, error: error.message || "Failed to generate questions" };
    }
}

export async function generatePerformanceAnalysis(resultId: string) {
    try {
        if (!process.env.GOOGLE_API_KEY) {
            return { success: false, error: "GOOGLE_API_KEY is not set" };
        }

        await connectDB();

        const result = await Result.findById(resultId)
            .populate("examId", "title totalMarks passingMarks")
            .populate("answers.questionId", "text type options correctAnswerText correctOption marks");

        if (!result) return { success: false, error: "Result not found" };

        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // Construct a summary of the attempt
        const summary = {
            examTitle: result.examId.title,
            score: result.score,
            totalMarks: result.examId.totalMarks,
            answers: result.answers.map((a: any) => ({
                question: a.questionId?.text || "Unknown Question",
                userAnswer: a.userAnswer,
                isCorrect: a.isCorrect,
                correctAnswer: a.questionId?.type === "mcq" ?
                    (a.questionId.options ? a.questionId.options[a.questionId.correctOption] : "N/A") :
                    a.questionId?.correctAnswerText
            }))
        };

        const prompt = `Analyze the student's performance in the exam "${summary.examTitle}". 
        Score: ${summary.score}/${summary.totalMarks}.
        Data: ${JSON.stringify(summary.answers).substring(0, 5000)}...
        
        Provide a concise analysis including:
        1. Overall performance summary.
        2. Key strengths (topics/questions they got right).
        3. Areas for improvement (topics/questions they got wrong).
        4. Specific study advice.
        
        Keep the tone encouraging but professional. formatted in Markdown.`;

        const aiResult = await model.generateContent(prompt);
        const response = await aiResult.response;
        const analysis = response.text();

        return { success: true, analysis };

    } catch (error: any) {
        console.error("Error generating analysis:", error);
        return { success: false, error: error.message || "Failed to analyze result" };
    }
}
