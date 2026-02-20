import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FilePlus, Edit, Trash2, BarChart2, Eye } from "lucide-react";
import { getTeacherExams } from "@/lib/actions/exam.actions";

export default async function TeacherDashboard() {
    const exams = await getTeacherExams();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
                <Link href="/dashboard/teacher/create-exam">
                    <Button className="flex items-center gap-2">
                        <FilePlus className="w-4 h-4" />
                        Create Exam
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
                        <BarChart2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{exams.length}</div>
                    </CardContent>
                </Card>
                {/* Add more KPI cards as needed */}
            </div>

            <h2 className="text-xl font-semibold mt-8">Recent Exams</h2>
            {exams.length === 0 ? (
                <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed">
                    <p className="text-gray-500 mb-4">You haven't created any exams yet.</p>
                    <Link href="/dashboard/teacher/create-exam">
                        <Button variant="outline">Create Your First Exam</Button>
                    </Link>
                </div>
            ) : (
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 font-medium text-gray-700">Exam Title</th>
                                <th className="px-6 py-3 font-medium text-gray-700">Duration</th>
                                <th className="px-6 py-3 font-medium text-gray-700">Status</th>
                                <th className="px-6 py-3 font-medium text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {exams.map((exam: any) => (
                                <tr key={exam._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        <Link href={`/dashboard/teacher/exams/${exam._id}`} className="hover:underline text-indigo-600">
                                            {exam.title}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{exam.duration} mins</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${exam.isPublished ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {exam.isPublished ? "Published" : "Draft"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <Link href={`/dashboard/teacher/exams/${exam._id}`}>
                                            <Button variant="ghost" size="icon" title="View Details">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                        {/* Future: Add Delete/Edit functionality */}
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
