"use server";

import { currentUser } from "@clerk/nextjs/server";
import connectDB from "@/lib/db";
import Exam from "@/lib/models/Exam";
import Result from "@/lib/models/Result";
import ProctoringLog from "@/lib/models/ProctoringLog";
import { revalidatePath } from "next/cache";

// Log a proctoring violation
export async function logViolation(examId: string, violationType: string, details?: string) {
    try {
        const user = await currentUser();
        if (!user) return; // Should not happen in protected route

        await connectDB();
        await ProctoringLog.create({
            examId,
            studentId: user.id,
            violationType,
            details,
        });

        // Also update Result or User record if needed to track total violations during *active* attempt?
        // Usually we query logs later.
    } catch (error) {
        console.error("Error logging violation:", error);
    }
}

// Submit exam answers
export async function submitExam(examId: string, answers: any[], violationCount: number) {
    try {
        const user = await currentUser();
        if (!user) throw new Error("Unauthorized");

        await connectDB();

        const exam = await Exam.findById(examId).populate("questions");
        if (!exam) throw new Error("Exam not found");

        let score = 0;
        const processedAnswers = [];

        // Auto-grading
        for (const answer of answers) {
            const question = exam.questions.find((q: any) => q._id.toString() === answer.questionId);
            let marksObtained = 0;
            let isCorrect = false;

            if (question) {
                if (question.type === "mcq") {
                    if (Number(answer.userAnswer) === question.correctOption) {
                        marksObtained = question.marks;
                        score += marksObtained;
                        isCorrect = true;
                    }
                } else {
                    // Descriptive: marks 0 initially, need manual grading
                    marksObtained = 0;
                }
            }

            processedAnswers.push({
                questionId: answer.questionId,
                userAnswer: answer.userAnswer,
                isCorrect,
                marksObtained,
            });
        }

        const newResult = await Result.create({
            examId,
            studentId: user.id,
            studentName: `${user.firstName} ${user.lastName}`,
            score,
            answers: processedAnswers,
            status: "completed",
            proctoringViolationCount: violationCount,
        });

        revalidatePath(`/dashboard/student`);
        return JSON.parse(JSON.stringify(newResult));

    } catch (error) {
        console.error("Error submitting exam:", error);
        throw new Error("Failed to submit exam");
    }
}

export async function getStudentResults() {
    try {
        const user = await currentUser();
        if (!user) return [];

        await connectDB();

        // Populate exam title
        const results = await Result.find({ studentId: user.id })
            .populate("examId", "title totalMarks passingMarks")
            .sort({ createdAt: -1 });

        return JSON.parse(JSON.stringify(results));
    } catch (error) {
        console.error("Error fetching student results:", error);
        return [];
    }
}

export async function getResultById(resultId: string) {
    try {
        await connectDB();
        const result = await Result.findById(resultId)
            .populate("examId", "title totalMarks passingMarks")
            .populate("answers.questionId", "text type options correctAnswerText correctOption marks"); // Populate question details

        return JSON.parse(JSON.stringify(result));
    } catch (error) {
        console.error("Error fetching result details:", error);
        return null;
    }
}
