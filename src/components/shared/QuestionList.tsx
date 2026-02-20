"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { deleteQuestion } from "@/lib/actions/exam.actions";
import { Trash2 } from "lucide-react";
import { useState } from "react";

interface Question {
    _id: string;
    text: string;
    type: "mcq" | "descriptive";
    options?: string[];
    correctOption?: number;
    marks: number;
}

export default function QuestionList({ questions, examId }: { questions: Question[], examId: string }) {
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleDelete = async (questionId: string) => {
        if (!confirm("Are you sure you want to delete this question?")) return;

        setDeletingId(questionId);
        try {
            await deleteQuestion(questionId, examId);
        } catch (error) {
            console.error("Failed to delete question", error);
        } finally {
            setDeletingId(null);
        }
    };

    if (questions.length === 0) {
        return <div className="text-center py-8 text-muted-foreground">No questions added yet.</div>;
    }

    return (
        <div className="space-y-4">
            {questions.map((q, index) => (
                <Card key={q._id}>
                    <CardContent className="p-4 flex justify-between items-start">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-lg text-primary">Q{index + 1}.</span>
                                <span className="font-medium text-lg">{q.text}</span>
                            </div>
                            <div className="text-sm text-gray-500 ml-8">
                                Type: <span className="uppercase">{q.type}</span> | Marks: {q.marks}
                            </div>
                            {q.type === 'mcq' && q.options && (
                                <ul className="ml-8 list-disc list-inside text-sm text-gray-600 mt-2">
                                    {q.options.map((opt: string, i: number) => (
                                        <li key={i} className={i === q.correctOption ? "text-green-600 font-semibold" : ""}>
                                            {opt} {i === q.correctOption && "(Correct)"}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(q._id)}
                            disabled={deletingId === q._id}
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
