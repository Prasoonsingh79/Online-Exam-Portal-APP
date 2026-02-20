"use client";

import { Button } from "@/components/ui/button";
import { togglePublishExam } from "@/lib/actions/exam.actions";
import { Loader2, Globe, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PublishButton({ examId, isPublished }: { examId: string; isPublished: boolean }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleToggle() {
        setLoading(true);
        try {
            await togglePublishExam(examId);
            // Router refresh handles the UI update since server action revalidates path
            router.refresh();
        } catch (error) {
            console.error("Failed to update status", error);
            // Show error toast
            alert("Failed to update status");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Button
            onClick={handleToggle}
            disabled={loading}
            variant={isPublished ? "outline" : "default"}
            className={isPublished ? "border-yellow-600 text-yellow-700 hover:bg-yellow-50" : "bg-green-600 hover:bg-green-700 text-white"}
        >
            {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : isPublished ? (
                <EyeOff className="mr-2 h-4 w-4" />
            ) : (
                <Globe className="mr-2 h-4 w-4" />
            )}
            {isPublished ? "Unpublish Exam" : "Publish Exam"}
        </Button>
    );
}
