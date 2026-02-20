"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription,
} from "@/components/ui/form";
import { createExam } from "@/lib/actions/exam.actions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const examSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().optional(),
    duration: z.coerce.number().min(1, "Duration must be at least 1 minute"),
    totalMarks: z.coerce.number().min(1, "Total marks must be at least 1"),
    passingMarks: z.coerce.number().min(0, "Passing marks cannot be negative"),
    startTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
    endTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
    mcqCount: z.coerce.number().min(0, "Cannot be negative").default(0),
    descriptiveCount: z.coerce.number().min(0, "Cannot be negative").default(0),
    mcqMarks: z.coerce.number().min(1, "Must be at least 1"),
    descriptiveMarks: z.coerce.number().min(1, "Must be at least 1"),
});

type ExamFormValues = z.infer<typeof examSchema>;

export default function CreateExamForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const form = useForm<ExamFormValues>({
        resolver: zodResolver(examSchema) as any,
        defaultValues: {
            title: "",
            description: "",
            duration: 60,
            totalMarks: 100,
            passingMarks: 40,
            startTime: "",
            endTime: "",
            mcqCount: 0,
            descriptiveCount: 0,
            // mcqMarks and descriptiveMarks intentionally omitted to start empty
        },
    });

    async function onSubmit(values: ExamFormValues) {
        setLoading(true);
        try {
            const newExam = await createExam(values);
            router.push(`/dashboard/teacher/exams/${newExam._id}`);
        } catch (error) {
            console.error("Failed to create exam", error);
            // Show toast
        } finally {
            setLoading(false);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">

                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Exam Title</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Mid-Term Physics" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Exam instructions..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Duration (minutes)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="totalMarks"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Total Marks</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="passingMarks"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Passing Marks</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="col-span-2 text-sm font-medium text-gray-500 mb-1">Question Configuration</div>
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="mcqCount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>MCQs Count</FormLabel>
                                    <FormControl>
                                        <Input type="number" min="0" {...field} value={field.value ?? 0} />
                                    </FormControl>
                                    <FormDescription>Number of multiple choice questions</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="mcqMarks"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Marks per MCQ</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min="1"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value === "" ? "" : Number(e.target.value))}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="descriptiveCount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Descriptive Count</FormLabel>
                                    <FormControl>
                                        <Input type="number" min="0" {...field} value={field.value ?? 0} />
                                    </FormControl>
                                    <FormDescription>Number of descriptive questions</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="descriptiveMarks"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Marks per Descriptive</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min="1"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value === "" ? "" : Number(e.target.value))}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="startTime"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Start Time</FormLabel>
                                <FormControl>
                                    <Input type="datetime-local" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="endTime"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>End Time</FormLabel>
                                <FormControl>
                                    <Input type="datetime-local" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Exam & Add Questions
                </Button>
            </form>
        </Form>
    );
}
