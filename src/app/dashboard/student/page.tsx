import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Clock, AlertTriangle, CheckCircle, GraduationCap, ArrowRight, Activity, Calendar } from "lucide-react";
import { getAssignedExams } from "@/lib/actions/exam.actions";
import { getStudentResults } from "@/lib/actions/attempt.actions";

export default async function StudentDashboard() {
    const assignedExams = await getAssignedExams();
    const results = await getStudentResults();

    const completedCount = results.length;
    // Exams that are not completed are considered active/pending
    const completedExamIds = new Set(results.map((r: any) => r.examId?._id?.toString()));
    const activeExams = assignedExams.filter((exam: any) => !completedExamIds.has(exam._id?.toString()));

    return (
        <div className="space-y-8 min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 -m-6 md:-m-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-500/20 pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Student Dashboard</h1>
                    <p className="text-slate-400">Welcome back! Here's an overview of your academic progress.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 backdrop-blur-sm">
                        <span className="text-xs text-indigo-400 font-medium uppercase block mb-1">Current Date</span>
                        <div className="flex items-center gap-2 text-white font-bold">
                            <Calendar className="w-4 h-4 text-indigo-400" />
                            {new Date().toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Active Exams"
                    value={activeExams.length}
                    label="Exams to take"
                    icon={<FileText className="h-5 w-5 text-indigo-400" />}
                    gradient="from-indigo-500/20 to-blue-600/5 group-hover:to-blue-600/10"
                    borderColor="border-indigo-500/30"
                />
                <StatsCard
                    title="Completed"
                    value={completedCount}
                    label="Exams finished"
                    icon={<CheckCircle className="h-5 w-5 text-emerald-400" />}
                    gradient="from-emerald-500/20 to-teal-600/5 group-hover:to-teal-600/10"
                    borderColor="border-emerald-500/30"
                />
                <StatsCard
                    title="Average Score"
                    value={`${results.length > 0 ? Math.round(results.reduce((acc: number, curr: any) => acc + (curr.score || 0), 0) / results.length) : 0}%`}
                    label="Performance"
                    icon={<Activity className="h-5 w-5 text-purple-400" />}
                    gradient="from-purple-500/20 to-pink-600/5 group-hover:to-pink-600/10"
                    borderColor="border-purple-500/30"
                />
                <StatsCard
                    title="Total Assigned"
                    value={assignedExams.length}
                    label="All time"
                    icon={<GraduationCap className="h-5 w-5 text-amber-400" />}
                    gradient="from-amber-500/20 to-orange-600/5 group-hover:to-orange-600/10"
                    borderColor="border-amber-500/30"
                />
            </div>

            {/* Active Exams Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                        <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                        Your Active Exams
                    </h2>
                </div>

                {activeExams.length === 0 ? (
                    <Card className="bg-slate-900/50 border-slate-800 text-center py-12 backdrop-blur-sm">
                        <CardContent>
                            <div className="bg-slate-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-slate-500" />
                            </div>
                            <h3 className="text-lg font-medium text-white mb-2">No active exams</h3>
                            <p className="text-slate-400 max-w-sm mx-auto">You're all caught up! Check back later for new assignments.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {activeExams.map((exam: any) => {
                            const now = new Date();
                            const start = new Date(exam.startTime);
                            const isStarted = now >= start;

                            return (
                                <Card key={exam._id} className="group relative overflow-hidden bg-slate-900/40 border-slate-800 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="absolute -right-12 -top-12 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>

                                    <CardHeader className="relative">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${isStarted
                                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                : "bg-amber-500/10 text-amber-400 border-amber-500/20"}`}>
                                                {isStarted ? "Active Now" : "Upcoming"}
                                            </span>
                                            <div className="bg-slate-800/80 p-1.5 rounded-lg text-slate-400">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                        </div>
                                        <CardTitle className="text-xl text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                                            {exam.title}
                                        </CardTitle>
                                        <CardDescription className="text-slate-400">
                                            {exam.category || "General Assessment"}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="space-y-4 relative">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div className="bg-slate-950/30 p-2 rounded-lg border border-white/5">
                                                <span className="text-slate-500 text-xs block mb-1">Duration</span>
                                                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                                                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                                                    {exam.duration} mins
                                                </div>
                                            </div>
                                            <div className="bg-slate-950/30 p-2 rounded-lg border border-white/5">
                                                <span className="text-slate-500 text-xs block mb-1">Start Time</span>
                                                <div className="flex items-center gap-1.5 text-slate-300 font-medium truncate">
                                                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                                                    {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-2">
                                            {isStarted ? (
                                                <Link href={`/exam/${exam._id}`} className="block">
                                                    <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all group-hover:shadow-indigo-500/40">
                                                        Start Exam
                                                        <ArrowRight className="w-4 h-4 ml-2" />
                                                    </Button>
                                                </Link>
                                            ) : (
                                                <Button disabled className="w-full bg-slate-800 text-slate-500 border border-slate-700">
                                                    Not Started Yet
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Recent Results Section */}
            <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                        <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
                        Recent Results
                    </h2>
                </div>

                {results.length === 0 ? (
                    <Card className="bg-slate-900/50 border-slate-800 text-center py-8 backdrop-blur-sm">
                        <CardContent>
                            <p className="text-slate-400">No results available yet. Complete an exam to see your performance.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden shadow-xl backdrop-blur-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-950/50 border-b border-slate-800">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold text-slate-300">Exam Title</th>
                                        <th className="px-6 py-4 font-semibold text-slate-300">Date Taken</th>
                                        <th className="px-6 py-4 font-semibold text-slate-300">Score</th>
                                        <th className="px-6 py-4 font-semibold text-slate-300">Status</th>
                                        <th className="px-6 py-4 font-semibold text-slate-300 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/50">
                                    {results.slice(0, 5).map((result: any) => (
                                        <tr key={result._id} className="group hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-white group-hover:text-indigo-300 transition-colors">
                                                {result.examId?.title || "Unknown Exam"}
                                            </td>
                                            <td className="px-6 py-4 text-slate-400">
                                                {new Date(result.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-baseline gap-1">
                                                    <span className={`text-lg font-bold ${(result.score / (result.examId?.totalMarks || 100)) >= 0.7 ? 'text-emerald-400' :
                                                            (result.score / (result.examId?.totalMarks || 100)) >= 0.4 ? 'text-amber-400' : 'text-red-400'
                                                        }`}>
                                                        {result.score}
                                                    </span>
                                                    <span className="text-slate-500 text-xs">/ {result.examId?.totalMarks}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${result.status === 'completed'
                                                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                                                    }`}>
                                                    {result.status === 'completed' ? 'Completed' : result.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Link href={`/dashboard/student/results/${result._id}`}>
                                                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-white hover:bg-indigo-500/20">
                                                        <span className="sr-only">View</span>
                                                        <ArrowRight className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function StatsCard({ title, value, label, icon, gradient, borderColor }: any) {
    return (
        <Card className={`relative overflow-hidden bg-slate-900/40 ${borderColor} border backdrop-blur-sm hover:bg-slate-900/60 transition-colors group`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50`}></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                <CardTitle className="text-sm font-medium text-slate-200">{title}</CardTitle>
                <div className="p-2 bg-slate-950/50 rounded-lg border border-white/5">
                    {icon}
                </div>
            </CardHeader>
            <CardContent className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1">{value}</div>
                <p className="text-xs text-slate-400 font-medium">{label}</p>
            </CardContent>
        </Card>
    );
}
