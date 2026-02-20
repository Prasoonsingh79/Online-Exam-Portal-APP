"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { addQuestionToExam } from "@/lib/actions/exam.actions";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const questionSchema = z.object({
    text: z.string().min(1, "Question text is required"),
    type: z.enum(["mcq", "descriptive"]),
    marks: z.coerce.number().min(1),
    options: z.array(z.object({ value: z.string() })).optional(),
    correctOption: z.coerce.number().optional(), // Index
});

type QuestionFormValues = z.infer<typeof questionSchema>;

export default function AddQuestionForm({
    examId,
    onQuestionAdded,
    defaultMCQMarks = 1,
    defaultDescriptiveMarks = 5
}: {
    examId: string;
    onQuestionAdded?: () => void;
    defaultMCQMarks?: number;
    defaultDescriptiveMarks?: number;
}) {
    const [loading, setLoading] = useState(false);

    const form = useForm<QuestionFormValues>({
        resolver: zodResolver(questionSchema) as any,
        defaultValues: {
            text: "",
            type: "mcq",
            marks: defaultMCQMarks,
            options: [{ value: "" }, { value: "" }, { value: "" }, { value: "" }], // 4 default options
            correctOption: 0,
        },
    });

    const { fields } = useFieldArray({
        control: form.control,
        name: "options",
    });

    const watchType = form.watch("type");

    // Auto-update marks when type changes
    useEffect(() => {
        if (watchType === "mcq") {
            form.setValue("marks", defaultMCQMarks);
        } else if (watchType === "descriptive") {
            form.setValue("marks", defaultDescriptiveMarks);
        }
    }, [watchType, defaultMCQMarks, defaultDescriptiveMarks, form]);

    async function onSubmit(values: QuestionFormValues) {
        setLoading(true);
        try {
            // Transform options from object array to string array
            const formattedValues = {
                ...values,
                options: values.type === "mcq" ? values.options?.map((o) => o.value) : [],
                correctOption: values.type === "mcq" ? Number(values.correctOption) : undefined,
            };

            await addQuestionToExam(examId, formattedValues);
            form.reset({
                text: "",
                type: "mcq",
                marks: defaultMCQMarks,
                options: [{ value: "" }, { value: "" }, { value: "" }, { value: "" }],
                correctOption: 0,
            });
            if (onQuestionAdded) onQuestionAdded();
            // Toast success could go here
        } catch (error) {
            console.error("Failed to add question", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg bg-gray-50">
                <h3 className="font-semibold mb-2">Add New Question</h3>

                <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Question Type</FormLabel>
                            <FormControl>
                                <SelectNative {...field}>
                                    <option value="mcq">Multiple Choice (MCQ)</option>
                                    <option value="descriptive">Descriptive</option>
                                </SelectNative>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="text"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Question Text</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Enter question here..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="marks"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Marks</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {watchType === "mcq" && (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <FormLabel>Options</FormLabel>
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex items-center gap-2">
                                    <div className="flex-1">
                                        <FormField
                                            control={form.control}
                                            name={`options.${index}.value`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Input placeholder={`Option ${index + 1}`} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <FormField
                            control={form.control}
                            name="correctOption"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Correct Option</FormLabel>
                                    <FormControl>
                                        <SelectNative {...field}>
                                            {fields.map((_, index) => (
                                                <option key={index} value={index}>Option {index + 1}</option>
                                            ))}
                                        </SelectNative>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                )}

                <Button type="submit" disabled={loading} className="w-full">
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Add Question
                </Button>
            </form>
        </Form>
    );
}
