"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, FileText } from "lucide-react";
import { generatePerformanceAnalysis } from "@/lib/actions/gemini.actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AIResultAnalysis({ resultId }: { resultId: string }) {
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState("");
    const [error, setError] = useState("");

    const handleAnalyze = async () => {
        setLoading(true);
        setError("");
        try {
            const result = await generatePerformanceAnalysis(resultId);
            if (result.success) {
                setAnalysis(result.analysis || "No analysis generated.");
            } else {
                setError(result.error);
            }
        } catch (err) {
            console.error(err);
            setError("Failed to connect to AI server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="bg-gradient-to-br from-purple-50 to-white border-purple-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700">
                    <Sparkles className="w-5 h-5" />
                    AI Performance Analysis
                </CardTitle>
            </CardHeader>
            <CardContent>
                {!analysis && !loading && (
                    <div className="text-center py-6">
                        <p className="text-muted-foreground mb-4">
                            Get personalized feedback and study recommendations based on your performance.
                        </p>
                        <Button
                            onClick={handleAnalyze}
                            className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-200"
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Analyze My Result
                        </Button>
                        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
                    </div>
                )}

                {loading && (
                    <div className="flex flex-col items-center justify-center py-8 space-y-4">
                        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
                        <p className="text-sm text-purple-600 font-medium">Analyzing your answers...</p>
                    </div>
                )}

                {analysis && (
                    <div className="prose prose-purple max-w-none">
                        <div className="whitespace-pre-wrap text-gray-800 leading-relaxed p-4 bg-white/50 rounded-lg border border-purple-100 shadow-sm">
                            {analysis}
                        </div>
                        <div className="mt-6 flex justify-end">
                            <Button variant="outline" size="sm" onClick={() => setAnalysis("")}>
                                Close Analysis
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
