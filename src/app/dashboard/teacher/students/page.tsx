import { getStudents } from "@/lib/actions/user.actions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Mail, BookOpen, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default async function StudentsPage() {
    const students = await getStudents();

    return (
        <div className="space-y-6 container mx-auto py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Students</h1>
                    <p className="text-muted-foreground">Manage and view student progress.</p>
                </div>
                {/* Search placeholder - implementation requires client component or searchParams */}
                <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input type="search" placeholder="Search students... (coming soon)" disabled />
                    <Button type="submit" disabled size="icon"><Search className="h-4 w-4" /></Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{students.length}</div>
                    </CardContent>
                </Card>
                {/* Add more stats cards if needed */}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Enrolled Students</CardTitle>
                    <CardDescription>A list of all students registered in the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-700 font-medium">
                                <tr>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3 text-center">Exams Taken</th>
                                    <th className="px-4 py-3 text-right">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {students.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                            No students found.
                                        </td>
                                    </tr>
                                ) : (
                                    students.map((student: any) => (
                                        <tr key={student._id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium">
                                                {student.firstName} {student.lastName}
                                            </td>
                                            <td className="px-4 py-3 flex items-center gap-2 text-gray-500">
                                                <Mail className="w-3 h-3" />
                                                {student.email}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {student.examsTaken}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-right text-gray-500">
                                                {new Date(student.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
