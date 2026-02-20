import { getStudentResults } from "@/lib/actions/attempt.actions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eye, FileText, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function StudentResultsPage() {
    const results = await getStudentResults();

    return (
        <div className="space-y-6 container mx-auto py-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">My Exam Results</h1>
            </div>

            {results.length === 0 ? (
                <Card className="bg-gray-50 border-dashed border-2">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                        <FileText className="h-12 w-12 mb-4 text-gray-300" />
                        <p className="text-lg font-medium">No results found</p>
                        <p className="text-sm">You haven't completed any exams yet.</p>
                        <Link href="/dashboard/student">
                            <Button variant="link" className="mt-2 text-indigo-600">
                                Go to Dashboard
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-700">Exam Title</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Date Taken</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Score</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
                                <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {results.map((result: any) => (
                                <tr key={result._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{result.examId?.title || "Unknown Exam"}</div>
                                        <div className="text-xs text-gray-500">Duration: {result.examId?.duration || "?"} mins</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3 h-3" />
                                            {new Date(result.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="text-xs text-gray-400">{new Date(result.createdAt).toLocaleTimeString()}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-gray-900 text-base">
                                            {result.score} <span className="text-gray-400 font-normal text-sm">/ {result.examId?.totalMarks}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${result.status === 'completed'
                                                ? 'bg-green-50 text-green-700 border-green-200'
                                                : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                            }`}>
                                            {result.status === 'completed' ? <CheckCircle className="w-3 h-3 mr-1" /> : null}
                                            {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link href={`/dashboard/student/results/${result._id}`}>
                                            <Button size="sm" variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                                                <Eye className="w-4 h-4 mr-2" />
                                                View Details
                                            </Button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
