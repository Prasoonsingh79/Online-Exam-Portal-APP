import { getAssignedExams } from "@/lib/actions/exam.actions";
import { getStudentResults } from "@/lib/actions/attempt.actions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, CheckCircle, AlertCircle, Calendar, ArrowRight, XCircle } from "lucide-react";

export default async function StudentExamsPage() {
    const allExams = await getAssignedExams();
    const results = await getStudentResults();

    const completedExamIds = new Set(results.map((r: any) => r.examId?._id));

    const activeExams = allExams.filter((exam: any) => !completedExamIds.has(exam._id));
    const completedExams = allExams.filter((exam: any) => completedExamIds.has(exam._id));

    return (
        <div className="space-y-8 min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 -m-6 md:-m-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-500/20 pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Exams</h1>
                    <p className="text-slate-400">View and manage all your assigned and completed examinations.</p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
                    <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                    Active Assignments
                </h2>

                {activeExams.length === 0 ? (
                    <Card className="bg-slate-900/50 border-slate-800 text-center py-12 backdrop-blur-sm">
                        <CardContent>
                            <div className="bg-slate-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <AlertCircle className="w-8 h-8 text-slate-500" />
                            </div>
                            <h3 className="text-lg font-medium text-white mb-2">No active exams</h3>
                            <p className="text-slate-400 max-w-sm mx-auto">You don't have any pending exams at the moment.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {activeExams.map((exam: any) => {
                            const now = new Date();
                            const start = new Date(exam.startTime);
                            const end = new Date(exam.endTime);
                            const isStarted = now >= start;
                            const isEnded = now > end;

                            return (
                                <Card key={exam._id} className="group relative overflow-hidden bg-slate-900/40 border-slate-800 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="absolute -right-12 -top-12 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>

                                    <CardHeader className="relative">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${isEnded ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                                isStarted ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                    "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                                }`}>
                                                {isEnded ? "Expired" : isStarted ? "Available Now" : "Upcoming"}
                                            </span>
                                        </div>
                                        <CardTitle className="text-xl text-white group-hover:text-indigo-400 transition-colors line-clamp-2 min-h-[3.5rem]">
                                            {exam.title}
                                        </CardTitle>
                                        <CardDescription className="text-slate-400">
                                            {exam.duration} minutes • {exam.totalMarks || 100} Marks
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="space-y-4 relative">
                                        <div className="grid grid-cols-1 gap-2 text-sm">
                                            <div className="bg-slate-950/30 p-2 rounded-lg border border-white/5 flex justify-between items-center px-3">
                                                <span className="text-slate-500 text-xs">Starts</span>
                                                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                                                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                                                    {start.toLocaleDateString()} {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                            <div className="bg-slate-950/30 p-2 rounded-lg border border-white/5 flex justify-between items-center px-3">
                                                <span className="text-slate-500 text-xs">Ends</span>
                                                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                                                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                                                    {end.toLocaleDateString()} {end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-2">
                                            {isStarted && !isEnded ? (
                                                <Link href={`/exam/${exam._id}`} className="block">
                                                    <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all group-hover:shadow-indigo-500/40">
                                                        Start Exam
                                                        <ArrowRight className="w-4 h-4 ml-2" />
                                                    </Button>
                                                </Link>
                                            ) : (
                                                <Button disabled className="w-full bg-slate-800 text-slate-500 border border-slate-700">
                                                    {isEnded ? "Expired" : "Not Started Yet"}
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </section>

            {completedExams.length > 0 && (
                <section className="space-y-6 pt-8 border-t border-slate-800/50">
                    <h2 className="text-xl font-semibold flex items-center gap-2 text-slate-400">
                        <CheckCircle className="w-5 h-5" />
                        Completed Exams
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 opacity-75 hover:opacity-100 transition-opacity">
                        {completedExams.map((exam: any) => {
                            const result = results.find((r: any) => r.examId?._id === exam._id);
                            return (
                                <Card key={exam._id} className="bg-slate-900/30 border-slate-800 hover:bg-slate-900/50 transition-colors">
                                    <CardHeader>
                                        <CardTitle className="text-slate-300">{exam.title}</CardTitle>
                                        <CardDescription className="text-slate-500">Submitted on {result ? new Date(result.createdAt).toLocaleDateString() : 'Unknown'}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex justify-between items-center mb-4 text-sm">
                                            <span className="text-slate-500">Score</span>
                                            <span className={`font-bold ${result && (result.score / exam.totalMarks >= 0.4) ? 'text-emerald-400' : 'text-red-400'}`}>
                                                {result ? `${result.score} / ${exam.totalMarks}` : 'N/A'}
                                            </span>
                                        </div>
                                        {result && (
                                            <Link href={`/dashboard/student/results/${result._id}`}>
                                                <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                                                    View Result
                                                </Button>
                                            </Link>
                                        )}
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
}
