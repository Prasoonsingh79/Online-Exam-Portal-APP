"use server";

import { currentUser } from "@clerk/nextjs/server";
import connectDB from "@/lib/db";
import User from "@/lib/models/User";
import Result from "@/lib/models/Result";

export const syncUser = async () => {
    try {
        const clerkUser = await currentUser();

        if (!clerkUser) {
            return null;
        }

        await connectDB();

        const existingUser = await User.findOne({ clerkId: clerkUser.id });

        if (existingUser) {
            return JSON.parse(JSON.stringify(existingUser));
        }

        try {
            const newUser = await User.create({
                clerkId: clerkUser.id,
                email: clerkUser.emailAddresses[0].emailAddress,
                firstName: clerkUser.firstName,
                lastName: clerkUser.lastName,
                role: clerkUser.publicMetadata.role || "student",
            });
            return JSON.parse(JSON.stringify(newUser));
        } catch (error: any) {
            if (error.code === 11000) {
                const existingUser = await User.findOne({ clerkId: clerkUser.id });
                if (existingUser) {
                    return JSON.parse(JSON.stringify(existingUser));
                }
            }
            throw error;
        }
    } catch (error) {
        console.error("Error syncing user:", error);
        throw new Error("Failed to sync user");
    }
};

export const getUserRole = async (userId: string) => {
    try {
        await connectDB();
        const user = await User.findOne({ clerkId: userId });
        return user ? user.role : null;
    } catch (error) {
        console.error("Error getting user role:", error);
        return null;
    }
}

export async function getStudents() {
    try {
        await connectDB();
        const students = await User.find({ role: "student" }).sort({ createdAt: -1 });

        const studentsWithStats = await Promise.all(students.map(async (student: any) => {
            const resultCount = await Result.countDocuments({ studentId: student.clerkId });
            return {
                ...student.toObject(),
                _id: student._id.toString(),
                examsTaken: resultCount
            };
        }));

        return JSON.parse(JSON.stringify(studentsWithStats));
    } catch (error) {
        console.error("Error fetching students:", error);
        return [];
    }
}
