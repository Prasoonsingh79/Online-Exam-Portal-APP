import { getTeacherExams } from "@/lib/actions/exam.actions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle, Calendar, Clock, FileText, MoreVertical, Eye, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default async function TeacherExamsPage() {
    const exams = await getTeacherExams();

    return (
        <div className="space-y-6 container mx-auto py-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Exams</h1>
                    <p className="text-muted-foreground">View and manage all your created exams.</p>
                </div>
                <Link href="/dashboard/teacher/create-exam">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New Exam
                    </Button>
                </Link>
            </div>

            {exams.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed rounded-lg bg-gray-50">
                    <FileText className="mx-auto h-12 w-12 text-gray-300" />
                    <h3 className="mt-2 text-sm font-semibold text-gray-900">No exams created</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by creating a new exam.</p>
                    <div className="mt-6">
                        <Link href="/dashboard/teacher/create-exam">
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Create New Exam
                            </Button>
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {exams.map((exam: any) => (
                        <Card key={exam._id} className="flex flex-col hover:shadow-md transition-shadow border-t-4 border-t-indigo-500">
                            <CardHeader>
                                <div className="flex justify-between items-start gap-4">
                                    <CardTitle className="line-clamp-2 text-lg">{exam.title}</CardTitle>
                                    <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold ${exam.isPublished ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                                        }`}>
                                        {exam.isPublished ? "Published" : "Draft"}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-3 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-indigo-500" />
                                    <span>{exam.duration} minutes</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-indigo-500" />
                                    <span>{exam.questions?.length || 0} Questions</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-indigo-500" />
                                    <span>Created: {new Date(exam.createdAt).toLocaleDateString()}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="pt-4 border-t bg-gray-50/50">
                                <Link href={`/dashboard/teacher/exams/${exam._id}`} className="w-full">
                                    <Button variant="outline" className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                                        <Eye className="mr-2 w-4 h-4" />
                                        Manage Exam
                                    </Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
