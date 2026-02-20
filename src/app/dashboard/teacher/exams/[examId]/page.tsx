import { getExamById } from "@/lib/actions/exam.actions";
import AddQuestionForm from "@/components/forms/AddQuestionForm";
import QuestionList from "@/components/shared/QuestionList";
import PublishButton from "@/components/exam/PublishButton";
import AIQuestionGenerator from "@/components/forms/AIQuestionGenerator";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Trophy } from "lucide-react";

export default async function ExamDetailsPage({ params }: { params: Promise<{ examId: string }> }) {
    const { examId } = await params;
    const exam = await getExamById(examId);

    if (!exam) {
        notFound();
    }

    return (
        <div className="container mx-auto py-8 space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">{exam.title}</h1>
                    <p className="text-muted-foreground max-w-2xl">{exam.description || "No description provided."}</p>
                </div>
                <div className="flex gap-4 items-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${exam.isPublished ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {exam.isPublished ? 'Published' : 'Draft'}
                    </span>
                    <PublishButton examId={exam._id} isPublished={exam.isPublished} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Duration</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{exam.duration} min</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Marks</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{exam.totalMarks}</div>
                        <p className="text-xs text-muted-foreground">Passing: {exam.passingMarks}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Schedule</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm font-medium">Start: {new Date(exam.startTime).toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">End: {new Date(exam.endTime).toLocaleString()}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold">Questions ({exam.questions.length})</h2>
                    </div>

                    <QuestionList questions={exam.questions} examId={exam._id} />
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-8 space-y-6">
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                            <h3 className="font-semibold text-purple-800 mb-2">AI Assistant</h3>
                            <p className="text-xs text-purple-600 mb-4">Generate questions instantly based on your requirements.</p>
                            <AIQuestionGenerator examId={exam._id} />
                        </div>

                        <AddQuestionForm
                            examId={exam._id}
                            defaultMCQMarks={exam.mcqMarks}
                            defaultDescriptiveMarks={exam.descriptiveMarks}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
