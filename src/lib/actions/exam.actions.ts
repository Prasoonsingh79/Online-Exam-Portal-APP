"use server";

import { currentUser } from "@clerk/nextjs/server";
import connectDB from "@/lib/db";
import Exam from "@/lib/models/Exam";
import Question from "@/lib/models/Question";
import { revalidatePath } from "next/cache";

export async function createExam(examData: any) {
    try {
        const user = await currentUser();
        if (!user) throw new Error("Unauthorized");

        await connectDB();

        // 1. Create Questions first (if they are embedded or separate)
        // For simplicity, assuming questions are passed with the examData and we create them here
        // In a real app, you might create questions separately or use a transaction.

        const questionIds = [];
        if (examData.questions && examData.questions.length > 0) {
            for (const q of examData.questions) {
                const newQuestion = await Question.create({
                    ...q,
                    createdBy: user.id
                });
                questionIds.push(newQuestion._id);
            }
        }

        // 2. Create Exam
        const newExam = await Exam.create({
            ...examData,
            mcqMarks: examData.mcqMarks ?? 1,
            descriptiveMarks: examData.descriptiveMarks ?? 5,
            questions: questionIds,
            createdBy: user.id,
        });

        revalidatePath("/dashboard/teacher");
        return JSON.parse(JSON.stringify(newExam));

    } catch (error) {
        console.error("Error creating exam:", error);
        throw new Error("Failed to create exam");
    }
}

export async function getExamById(examId: string) {
    try {
        await connectDB();
        const exam = await Exam.findById(examId).populate("questions");
        return JSON.parse(JSON.stringify(exam));
    } catch (error) {
        console.error("Error fetching exam:", error);
        return null;
    }
}

export async function addQuestionToExam(examId: string, questionData: any) {
    try {
        const user = await currentUser();
        if (!user) throw new Error("Unauthorized");

        await connectDB();

        const newQuestion = await Question.create({
            ...questionData,
            createdBy: user.id
        });

        await Exam.findByIdAndUpdate(examId, {
            $push: { questions: newQuestion._id }
        });

        revalidatePath(`/dashboard/teacher/exams/${examId}`);
        return JSON.parse(JSON.stringify(newQuestion));
    } catch (error) {
        console.error("Error adding question:", error);
        throw new Error("Failed to add question");
    }
}

export async function deleteQuestion(questionId: string, examId: string) {
    try {
        await connectDB();
        await Question.findByIdAndDelete(questionId);
        await Exam.findByIdAndUpdate(examId, {
            $pull: { questions: questionId }
        });
        revalidatePath(`/dashboard/teacher/exams/${examId}`);
    } catch (error) {
        console.error("Error deleting question:", error);
        throw new Error("Failed to delete question");
    }
}

export async function getExamForStudent(examId: string) {
    try {
        await connectDB();
        const exam = await Exam.findById(examId).populate("questions").lean();
        if (!exam) return null;

        // Sanitize questions to remove correct answers
        const sanitizedQuestions = exam.questions.map((q: any) => {
            const { correctOption, correctAnswerText, ...rest } = q;
            return rest;
        });

        return JSON.parse(JSON.stringify({ ...exam, questions: sanitizedQuestions }));
    } catch (error) {
        console.error("Error fetching exam for student:", error);
        return null;
    }
}

export async function getAssignedExams() {
    try {
        const user = await currentUser();
        if (!user) return [];

        await connectDB();

        // Find exams where assignedTo contains user ID OR assignedTo is empty (public maybe? or handle differently)
        // Adjust logic based on requirements. Prompt says "assign exams to classes/students".
        // Assuming strict assignment for now.
        const exams = await Exam.find({
            $or: [
                { assignedTo: user.id },
                { assignedTo: { $exists: false } }, // If no assignment, maybe public? Or check specific flag. Useful for testing.
                { assignedTo: [] }
            ],
            isPublished: true
        }).sort({ startTime: 1 });


        return JSON.parse(JSON.stringify(exams));
    } catch (error) {
        console.error("Error fetching assigned exams:", error);
        return [];
    }
}

export async function getTeacherExams() {
    try {
        const user = await currentUser();
        if (!user) throw new Error("Unauthorized");

        await connectDB();

        const exams = await Exam.find({ createdBy: user.id }).sort({ createdAt: -1 });
        return JSON.parse(JSON.stringify(exams));
    } catch (error) {
        console.error("Error fetching teacher exams:", error);
        return [];
    }
}

export async function togglePublishExam(examId: string) {
    try {
        const user = await currentUser();
        if (!user) throw new Error("Unauthorized");

        await connectDB();

        const exam = await Exam.findById(examId);
        if (!exam) throw new Error("Exam not found");

        // Toggle the status
        exam.isPublished = !exam.isPublished;
        await exam.save();

        revalidatePath(`/dashboard/teacher/exams/${examId}`);
        revalidatePath(`/dashboard/student`);
        return { success: true, isPublished: exam.isPublished };
    } catch (error) {
        console.error("Error publishing exam:", error);
        throw new Error("Failed to update exam status");
    }
}
