import mongoose, { Schema } from "mongoose";

const ProctoringLogSchema = new Schema(
    {
        examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
        studentId: { type: String, required: true }, // Clerk ID
        timestamp: { type: Date, default: Date.now },
        violationType: {
            type: String,
            enum: ["tab_switch", "face_not_detected", "multiple_faces", "copy_paste", "other"],
            required: true,
        },
        details: { type: String },
        screenshotUrl: { type: String }, // Optional
    },
    { timestamps: true }
);

export default mongoose.models.ProctoringLog ||
    mongoose.model("ProctoringLog", ProctoringLogSchema);
