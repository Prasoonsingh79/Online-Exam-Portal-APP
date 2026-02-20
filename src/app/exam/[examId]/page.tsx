import { getExamForStudent } from "@/lib/actions/exam.actions";
import ExamInterface from "@/components/exam/ExamInterface";
import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

export default async function ExamPage({ params }: { params: Promise<{ examId: string }> }) {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    const { examId } = await params;
    const exam = await getExamForStudent(examId);

    if (!exam) {
        notFound();
    }

    return (
        <div className="h-screen w-full bg-background flex flex-col">
            <ExamInterface exam={exam} />
        </div>
    );
}
