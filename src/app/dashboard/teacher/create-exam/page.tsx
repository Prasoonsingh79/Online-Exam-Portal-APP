import CreateExamForm from "@/components/forms/CreateExamForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateExamPage() {
    return (
        <div className="container max-w-4xl mx-auto py-10">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Exam</CardTitle>
                    <CardDescription>
                        Enter the basic details of the exam. After saving, you can add questions and configure proctoring settings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <CreateExamForm />
                </CardContent>
            </Card>
        </div>
    );
}
