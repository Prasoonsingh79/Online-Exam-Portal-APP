import { getResultById } from "@/lib/actions/attempt.actions";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, XCircle, Printer, FileText, AlertTriangle, ArrowLeft, Trophy, Calendar } from "lucide-react";
import Link from "next/link";
import PrintButton from "@/components/shared/PrintButton";
import AIResultAnalysis from "@/components/exam/AIResultAnalysis";

export default async function ResultDetailsPage({ params }: { params: Promise<{ resultId: string }> }) {
    const { resultId } = await params;
    const result = await getResultById(resultId);

    if (!result) {
        notFound();
    }

    const exam = result.examId;
    const isPassed = result.score >= (exam.passingMarks || 0);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 -m-6 md:-m-8 font-sans print:p-0 print:bg-white print:text-black print:overflow-visible print:m-0 print:h-auto">
            {/* Print styles - forces white background for printing */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    @page { margin: 1cm; size: auto; }
                    html, body { 
                        background: white !important; 
                        color: black !important; 
                        height: auto !important; 
                        overflow: visible !important; 
                        min-height: auto !important;
                    }
                    .print-hidden { display: none !important; }
                    .print-content { 
                        background: white !important; 
                        color: black !important; 
                        box-shadow: none !important; 
                        border: none !important;
                        overflow: visible !important;
                        position: static !important;
                    }
                    /* Ensure page breaks happen cleanly between questions */
                    .print-break-inside-avoid {
                        break-inside: avoid !important;
                        page-break-inside: avoid !important;
                    }
                }
            `}} />

            <div className="container mx-auto max-w-5xl space-y-8 print:w-full print:max-w-none print:space-y-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print-hidden">
                    <div>
                        <Link href="/dashboard/student" className="inline-flex items-center text-slate-400 hover:text-white mb-2 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight text-white">Exam Result</h1>
                    </div>
                    <PrintButton />
                </div>

                {/* Score Card */}
                <Card className="print-content relative bg-slate-900/50 border-slate-800 shadow-2xl backdrop-blur-sm print:shadow-none print:border-none">
                    <div className={`absolute top-0 left-0 w-full h-1 ${isPassed ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    <CardHeader className="border-b border-slate-800/50 p-6 md:p-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div>
                                <CardTitle className="text-3xl font-bold text-white mb-2">{exam.title}</CardTitle>
                                <div className="space-y-1 text-slate-400">
                                    <p className="flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        Student: <span className="text-slate-200 font-medium">{result.studentName}</span>
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Date: <span className="text-slate-200 font-medium">{new Date(result.submittedAt).toLocaleString()}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 bg-slate-950/30 p-4 rounded-2xl border border-slate-800/50">
                                <div className="text-right">
                                    <div className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Total Score</div>
                                    <div className="flex items-baseline justify-end gap-2">
                                        <span className={`text-4xl font-black ${isPassed ? 'text-emerald-400' : 'text-red-400'}`}>
                                            {result.score}
                                        </span>
                                        <span className="text-slate-500 text-xl font-medium">/ {exam.totalMarks}</span>
                                    </div>
                                </div>
                                <div className={`h-16 w-16 rounded-full flex items-center justify-center border-4 ${isPassed
                                    ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                    : 'border-red-500/20 bg-red-500/10 text-red-400'
                                    }`}>
                                    <Trophy className="w-8 h-8" />
                                </div>
                            </div>
                        </div>
                        <div className={`mt-6 inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold tracking-wide border ${isPassed
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                            }`}>
                            STATUS: {isPassed ? 'PASSED' : 'FAILED'}
                        </div>
                    </CardHeader>

                    <CardContent className="p-6 md:p-8 space-y-8">
                        {/* AI Analysis Section */}
                        <div className="print-hidden">
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <span className="w-1 h-5 bg-purple-500 rounded-full"></span>
                                AI Performance Analysis
                            </h3>
                            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-1">
                                <AIResultAnalysis resultId={result._id} />
                            </div>
                        </div>

                        {/* Question Analysis */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2 border-b border-slate-800 pb-4">
                                <span className="w-1 h-5 bg-indigo-500 rounded-full"></span>
                                Detailed Question Analysis
                            </h3>

                            <div className="space-y-6">
                                {result.answers.map((answer: any, index: number) => {
                                    const question = answer.questionId;
                                    if (!question) return null;

                                    return (
                                        <div key={index} className="group relative bg-slate-900/30 border border-slate-800 rounded-xl p-6 transition-all hover:bg-slate-900/50 hover:border-slate-700 print:break-inside-avoid print:bg-white print:border-gray-200">
                                            <div className="flex flex-col md:flex-row md:items-start gap-6">
                                                {/* Question Number */}
                                                <div className="flex-shrink-0">
                                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 text-slate-300 font-bold font-mono text-sm border border-slate-700">
                                                        Q{index + 1}
                                                    </span>
                                                </div>

                                                <div className="flex-1 space-y-4">
                                                    <div>
                                                        <p className="font-medium text-lg text-slate-200 leading-relaxed print:text-black">{question.text}</p>
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 uppercase tracking-wide">
                                                                {question.type}
                                                            </span>
                                                            <span className="text-xs text-slate-500">
                                                                {question.marks} Marks
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                        {/* User Answer */}
                                                        <div className={`p-4 rounded-lg border relative overflow-hidden ${answer.isCorrect
                                                            ? 'bg-emerald-950/20 border-emerald-500/20'
                                                            : 'bg-red-950/20 border-red-500/20'
                                                            }`}>
                                                            <div className={`absolute top-0 left-0 w-1 h-full ${answer.isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                                            <span className={`text-xs font-bold uppercase tracking-wider block mb-2 ${answer.isCorrect ? 'text-emerald-400' : 'text-red-400'
                                                                }`}>
                                                                Your Answer
                                                            </span>
                                                            <p className="text-slate-200 font-medium print:text-black">
                                                                {question.type === 'mcq'
                                                                    ? (question.options ? question.options[Number(answer.userAnswer)] : answer.userAnswer)
                                                                    : answer.userAnswer
                                                                }
                                                            </p>
                                                        </div>

                                                        {/* Correct Answer */}
                                                        <div className="p-4 rounded-lg border bg-indigo-950/20 border-indigo-500/20 relative overflow-hidden">
                                                            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                                                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-2">
                                                                Correct Answer
                                                            </span>
                                                            <p className="text-slate-200 font-medium print:text-black">
                                                                {question.type === 'mcq'
                                                                    ? (question.options ? question.options[question.correctOption] : "Option " + (question.correctOption + 1))
                                                                    : (question.correctAnswerText || "Manual Grading Required")
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Marks Badge */}
                                                <div className="md:text-right min-w-[100px] flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2">
                                                    {answer.isCorrect ? (
                                                        <>
                                                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                                                <CheckCircle className="w-4 h-4" />
                                                                <span>+{answer.marksObtained}</span>
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <div className="flex items-center gap-1.5 text-red-400 font-bold bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
                                                                <XCircle className="w-4 h-4" />
                                                                <span>0</span>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Proctoring Alert */}
                {result.proctoringViolationCount > 0 && (
                    <div className="print-hidden border border-amber-500/30 bg-amber-500/10 p-4 rounded-xl text-amber-200 flex items-start gap-3 backdrop-blur-sm">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-400" />
                        <div>
                            <h4 className="font-bold mb-1 text-amber-400">Proctoring Alert</h4>
                            <p className="text-sm opacity-90">This exam session recorded <span className="font-bold">{result.proctoringViolationCount}</span> violations (e.g., tab switching). These have been flagged for administrator review.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
