import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";

export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        await connectDB();

        const user = await User.findOneAndUpdate(
            { clerkId: userId },
            { role: "teacher" },
            { new: true }
        );

        if (!user) {
            return new NextResponse("User not found", { status: 404 });
        }

        return NextResponse.json({
            message: "Success! Your role has been updated to 'teacher'. go to /dashboard now.",
            user
        });
    } catch (error) {
        console.error("Error updating user role:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
