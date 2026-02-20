import mongoose, { Schema } from "mongoose";

const ResultSchema = new Schema(
    {
        examId: {
            type: Schema.Types.ObjectId,
            ref: "Exam",
            required: true,
        },
        studentId: { type: String, required: true }, // Clerk ID
        studentName: { type: String }, // Optional, helpful for display
        score: { type: Number, default: 0 },
        answers: [
            {
                questionId: {
                    type: Schema.Types.ObjectId,
                    ref: "Question",
                },
                userAnswer: { type: Schema.Types.Mixed }, // option index or text
                isCorrect: { type: Boolean },
                marksObtained: { type: Number, default: 0 },
            },
        ],
        status: {
            type: String,
            enum: ["completed", "pending_grading", "failed"], // failed due to proctoring violation perhaps
            default: "completed",
        },
        submittedAt: { type: Date, default: Date.now },
        proctoringViolationCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export default mongoose.models.Result || mongoose.model("Result", ResultSchema);
