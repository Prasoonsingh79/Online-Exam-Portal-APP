import mongoose, { Schema } from "mongoose";

const QuestionSchema = new Schema(
    {
        text: { type: String, required: true },
        type: {
            type: String,
            enum: ["mcq", "descriptive"],
            required: true,
        },
        options: [{ type: String }], // Array for MCQ options
        correctOption: { type: Number }, // Index of the correct option (0-3) for MCQs
        correctAnswerText: { type: String }, // For descriptive grading reference (optional but helpful)
        marks: { type: Number, required: true },
        examId: { type: Schema.Types.ObjectId, ref: "Exam" }, // Optional back-ref
        createdBy: { type: String, required: true }, // Clerk ID of creator
    },
    { timestamps: true }
);

export default mongoose.models.Question ||
    mongoose.model("Question", QuestionSchema);
