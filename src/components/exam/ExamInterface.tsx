"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, Clock, Loader2, Maximize, AlertTriangle } from "lucide-react";
import { submitExam, logViolation } from "@/lib/actions/attempt.actions";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface ExamInterfaceProps {
    exam: any; // Using any for simplicity here, but should be typed
}

export default function ExamInterface({ exam }: ExamInterfaceProps) {
    const router = useRouter();
    const [step, setStep] = useState<"intro" | "active" | "submitted">("intro");
    const [timeLeft, setTimeLeft] = useState(exam.duration * 60); // seconds
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const webcamRef = useRef<Webcam>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [tabSwitchCount, setTabSwitchCount] = useState(0);
    const [loading, setLoading] = useState(false);

    // Proctoring: Detect Tab Switch
    useEffect(() => {
        if (step !== "active") return;

        const handleVisibilityChange = () => {
            if (document.hidden) {
                setTabSwitchCount((prev) => {
                    const newCount = prev + 1;
                    logViolation(exam._id, "tab_switch", `Tab switch #${newCount}`);
                    if (newCount >= (exam.securityConfig?.tabSwitchLimit || 3)) {
                        alert("You have exceeded the tab switch limit. Exam will be auto-submitted.");
                        handleSubmit();
                    }
                    return newCount;
                });
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, [step, exam._id, exam.securityConfig?.tabSwitchLimit]);

    // Proctoring: Timer
    useEffect(() => {
        if (step !== "active") return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [step]);

    // Fullscreen Enforcer
    const enterFullscreen = async () => {
        try {
            await document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } catch (err) {
            console.error("Error entering fullscreen", err);
        }
    };

    useEffect(() => {
        if (step === "active") {
            const handleFullscreenChange = () => {
                if (!document.fullscreenElement) {
                    setIsFullscreen(false);
                    // warning or log violation
                    logViolation(exam._id, "fullscreen_exit", "Exited fullscreen");
                }
            };
            document.addEventListener("fullscreenchange", handleFullscreenChange);
            return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
        }
    }, [step, exam._id]);

    const handleStartExam = () => {
        setStep("active");
        enterFullscreen();
    };

    const answersRef = useRef<Record<string, string>>({});

    const handleAnswerChange = (questionId: string, value: string) => {
        setAnswers((prev) => {
            const newAnswers = { ...prev, [questionId]: value };
            answersRef.current = newAnswers;
            return newAnswers;
        });
    };

    const handleSubmit = useCallback(async () => {
        setLoading(true);
        try {
            // Use Ref for latest answers
            const answersArray = Object.entries(answersRef.current).map(([qId, val]) => ({
                questionId: qId,
                userAnswer: val
            }));

            await submitExam(exam._id, answersArray, tabSwitchCount);
            setStep("submitted");
            if (document.fullscreenElement) document.exitFullscreen();

            setTimeout(() => {
                router.push("/dashboard/student");
            }, 2000);

        } catch (error) {
            console.error("Failed to submit exam", error);
            alert("Failed to submit. Please try again or contact support.");
        } finally {
            setLoading(false);
        }
    }, [exam._id, router, tabSwitchCount]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (step === "intro") {
        return (
            <div className="flex items-center justify-center min-h-screen p-4 bg-gray-50">
                <Card className="max-w-2xl w-full">
                    <CardHeader>
                        <CardTitle className="text-2xl text-center">Ready to Start?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">{exam.title}</h3>
                            <p className="text-muted-foreground">{exam.description || "No description."}</p>
                            <div className="flex gap-4 text-sm mt-2">
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {exam.duration} mins</span>
                                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> {exam.questions.length} Questions</span>
                            </div>
                        </div>

                        <div className="border rounded-lg p-4 bg-blue-50 text-blue-800">
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><AlertCircle className="w-5 h-5" /> Instructions</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                                <li>Ensure your webcam is enabled and functioning.</li>
                                <li>Switching tabs is monitored and limited to {exam.securityConfig?.tabSwitchLimit || 3} times.</li>
                                <li>The exam will run in fullscreen mode.</li>
                                <li>Do not close the browser window.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="border border-gray-300 rounded-md overflow-hidden bg-black w-64 h-48 flex items-center justify-center relative">
                                <Webcam
                                    audio={false}
                                    ref={webcamRef}
                                    screenshotFormat="image/jpeg"
                                    videoConstraints={{
                                        width: 256,
                                        height: 192,
                                        facingMode: "user"
                                    }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                {/* Fallback or loading state could be added here */}
                            </div>
                            <p className="text-xs text-muted-foreground">Webcam Check</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full text-lg h-12" onClick={handleStartExam}>Start Exam Now</Button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    if (step === "submitted") {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-green-800 p-4 text-center">
                <CheckCircle className="w-20 h-20 mb-4" />
                <h1 className="text-3xl font-bold mb-2">Exam Submitted Successfully!</h1>
                <p>Your answers have been recorded. You will be redirected shortly.</p>
            </div>
        );
    }

    const currentQuestion = exam.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === exam.questions.length - 1;

    return (
        <div className="flex flex-col h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white border-b shadow-sm p-4 flex items-center justify-between sticky top-0 z-10">
                <div className="font-bold text-lg truncate max-w-[200px] md:max-w-md">{exam.title}</div>
                <div className="flex items-center gap-4">
                    {tabSwitchCount > 0 && (
                        <div className="flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded text-xs font-bold animate-pulse">
                            <AlertTriangle className="w-3 h-3" />
                            Warnings: {tabSwitchCount}/{exam.securityConfig?.tabSwitchLimit || 3}
                        </div>
                    )}
                    <div className={cn("text-xl font-mono font-bold px-3 py-1 rounded", timeLeft < 300 ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-800")}>
                        {formatTime(timeLeft)}
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Question Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <Card>
                            <CardHeader>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-muted-foreground">Question {currentQuestionIndex + 1} of {exam.questions.length}</span>
                                    <span className="text-sm font-medium text-muted-foreground">{currentQuestion.marks} Marks</span>
                                </div>
                                <CardTitle className="text-xl leading-relaxed">{currentQuestion.text}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {currentQuestion.type === "mcq" ? (
                                    <div className="space-y-3">
                                        {currentQuestion.options?.map((option: string, index: number) => (
                                            <div key={index}
                                                className={cn(
                                                    "border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors flex items-center gap-3",
                                                    answers[currentQuestion._id] === OptionValueForIndex(index) ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600" : "border-gray-200"
                                                )}
                                                onClick={() => handleAnswerChange(currentQuestion._id, OptionValueForIndex(index))}
                                            >
                                                <div className={cn(
                                                    "w-5 h-5 rounded-full border flex items-center justify-center",
                                                    answers[currentQuestion._id] === OptionValueForIndex(index) ? "border-indigo-600 bg-indigo-600" : "border-gray-400"
                                                )}>
                                                    {answers[currentQuestion._id] === OptionValueForIndex(index) && <div className="w-2 h-2 rounded-full bg-white" />}
                                                </div>
                                                <span>{option}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <textarea
                                        className="w-full min-h-[200px] p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="Type your answer here..."
                                        value={answers[currentQuestion._id] || ""}
                                        onChange={(e) => handleAnswerChange(currentQuestion._id, e.target.value)}
                                    />
                                )}
                            </CardContent>
                            <CardFooter className="flex justify-between pt-6 border-t flex-wrap gap-4">
                                <Button
                                    variant="outline"
                                    onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                                    disabled={currentQuestionIndex === 0}
                                >
                                    Previous
                                </Button>

                                {isLastQuestion ? (
                                    <Button onClick={handleSubmit} disabled={loading} className="bg-green-600 hover:bg-green-700">
                                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Submit Exam
                                    </Button>
                                ) : (
                                    <Button onClick={() => setCurrentQuestionIndex(prev => Math.min(exam.questions.length - 1, prev + 1))}>
                                        Next Question
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    </div>
                </main>

                {/* Sidebar / Proctoring View */}
                <aside className="w-64 bg-white border-l p-4 hidden lg:flex flex-col gap-4">
                    <div className="border rounded-lg overflow-hidden bg-black aspect-video relative shadow-md">
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            mirrored
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 text-white text-[10px] px-1 rounded">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            REC
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        <h4 className="font-semibold text-sm mb-3 text-muted-foreground">Question Navigator</h4>
                        <div className="grid grid-cols-4 gap-2">
                            {exam.questions.map((q: any, i: number) => (
                                <button
                                    key={q._id}
                                    onClick={() => setCurrentQuestionIndex(i)}
                                    className={cn(
                                        "h-8 w-8 rounded flex items-center justify-center text-xs font-medium transition-colors",
                                        currentQuestionIndex === i ? "bg-indigo-600 text-white" :
                                            answers[q._id] ? "bg-green-100 text-green-700 border border-green-200" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    )}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    {!isFullscreen && (
                        <div className="bg-yellow-50 text-yellow-800 p-3 rounded text-xs border border-yellow-200">
                            <p className="font-bold flex items-center gap-1 mb-1"><AlertTriangle className="w-3 h-3" /> Warning</p>
                            Please enable fullscreen mode to continue without warnings.
                            <Button variant="outline" size="sm" className="w-full mt-2 h-7 text-xs" onClick={enterFullscreen}>
                                Enable Fullscreen
                            </Button>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}

function OptionValueForIndex(index: number) {
    return String(index); // Should match whatever we decide to store (index or text). Storing index as string "0", "1"...
    // Wait, submitExam logic uses Number(answer.userAnswer) === question.correctOption. So "0" -> 0. Correct.
}
