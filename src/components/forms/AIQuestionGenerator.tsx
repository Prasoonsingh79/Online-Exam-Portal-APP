"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generateQuestions } from "@/lib/actions/gemini.actions";
import { Loader2, Sparkles, X } from "lucide-react";
import { useRouter } from "next/navigation";

interface AIQuestionGeneratorProps {
    examId: string;
    defaultMCQMarks?: number;
    defaultDescriptiveMarks?: number;
}

export default function AIQuestionGenerator({
    examId,
    defaultMCQMarks = 1,
    defaultDescriptiveMarks = 5
}: AIQuestionGeneratorProps) {
    const [loading, setLoading] = useState(false);
    const [topic, setTopic] = useState("");
    const [count, setCount] = useState(5);
    const [type, setType] = useState<"mcq" | "descriptive">("mcq");
    const [difficulty, setDifficulty] = useState("Medium");
    const [marks, setMarks] = useState(defaultMCQMarks);
    const [open, setOpen] = useState(false);
    const router = useRouter();

    // Auto-update marks when type changes
    useEffect(() => {
        if (type === "mcq") {
            setMarks(defaultMCQMarks);
        } else {
            setMarks(defaultDescriptiveMarks);
        }
    }, [type, defaultMCQMarks, defaultDescriptiveMarks]);

    const handleGenerate = async () => {
        if (!topic) return;
        setLoading(true);
        try {
            const result = await generateQuestions(examId, topic, count, type, difficulty, marks);
            if (result.success) {
                setOpen(false);
                router.refresh();
            } else {
                alert(`Error: ${result.error}`);
            }
        } catch (error) {
            console.error(error);
            alert("Failed to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    if (!open) {
        return (
            <Button onClick={() => setOpen(true)} variant="outline" className="gap-2 w-full border-purple-200 text-purple-700 hover:bg-purple-50">
                <Sparkles className="w-4 h-4" />
                Generate Questions with AI
            </Button>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 space-y-4 animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        AI Generator
                    </h2>
                    <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Topic / Subject</label>
                        <Input
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. World War II History"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Count</label>
                            <Input
                                type="number"
                                min={1}
                                max={10}
                                value={count}
                                onChange={(e) => setCount(parseInt(e.target.value))}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Marks per Question</label>
                            <Input
                                type="number"
                                min={1}
                                value={marks}
                                onChange={(e) => setMarks(parseInt(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Difficulty</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Question Type</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={type}
                                onChange={(e) => setType(e.target.value as any)}
                            >
                                <option value="mcq">Multiple Choice</option>
                                <option value="descriptive">Descriptive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="pt-2">
                    <Button
                        onClick={handleGenerate}
                        disabled={loading || !topic}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            "Generate & Add Questions"
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
