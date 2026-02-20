import mongoose, { Schema } from "mongoose";

const ExamSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        instructions: { type: String },
        duration: { type: Number, required: true }, // in minutes
        totalMarks: { type: Number, required: true },
        passingMarks: { type: Number, default: 0 },
        startTime: { type: Date, required: true },
        endTime: { type: Date, required: true }, // The window during which the exam is available or deadline
        questions: [{ type: Schema.Types.ObjectId, ref: "Question" }], // Array of question references
        createdBy: { type: String, required: true }, // Clerk ID of creator
        assignedTo: [{ type: String }], // Array of student Clerk IDs or class identifiers
        isPublished: { type: Boolean, default: false },
        googleFormLink: { type: String }, // Optional alternative if integrating Google Forms
        mcqCount: { type: Number, default: 0 },
        descriptiveCount: { type: Number, default: 0 },
        mcqMarks: { type: Number, default: 1 }, // Default marks per MCQ
        descriptiveMarks: { type: Number, default: 5 }, // Default marks per descriptive question
        securityConfig: {
            webcamRequired: { type: Boolean, default: true },
            screenShareRequired: { type: Boolean, default: false },
            fullScreenMode: { type: Boolean, default: true },
            tabSwitchLimit: { type: Number, default: 3 },
        },
    },
    { timestamps: true }
);

export default mongoose.models.Exam || mongoose.model("Exam", ExamSchema);
