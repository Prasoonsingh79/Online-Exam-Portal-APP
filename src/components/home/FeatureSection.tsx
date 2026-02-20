import { Shield, Target, Users, CheckCircle, Lock, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function FeatureSection() {
    return (
        <section className="container mx-auto px-4 py-24 md:px-6 lg:py-32 relative z-10" id="features">
            <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
            </div>

            <div className="mb-20 text-center">
                <span className="text-indigo-400 font-semibold tracking-wider text-sm uppercase mb-3 block">Why Choose Us</span>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                    Cutting-Edge Features
                </h2>
                <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                    Designed for the modern era of education. Secure, scalable, and smarter than ever before.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <FeatureCard
                    icon={<Shield className="h-8 w-8 text-indigo-400" />}
                    title="AI Proctoring"
                    description="Real-time webcam monitoring and face detection algorithms ensure 100% exam integrity without invasive software."
                />
                <FeatureCard
                    icon={<Target className="h-8 w-8 text-indigo-400" />}
                    title="Precise Analytics"
                    description="Get deep insights into student performance with granular reports on question difficulty and topic proficiency."
                />
                <FeatureCard
                    icon={<Users className="h-8 w-8 text-indigo-400" />}
                    title="Role-Based Access"
                    description="Separate, secure dashboards for Admins, Teachers, and Students with custom permission levels."
                />
                <FeatureCard
                    icon={<CheckCircle className="h-8 w-8 text-indigo-400" />}
                    title="Auto Grading"
                    description="Instant results for objective questions. Streamlined workflow for manual grading of descriptive answers."
                />
                <FeatureCard
                    icon={<Lock className="h-8 w-8 text-indigo-400" />}
                    title="Secure Environment"
                    description="Fullscreen enforcement, tab-switch logging, and copy-paste prevention to maintain a fair testing ground."
                />
                <FeatureCard
                    icon={<Zap className="h-8 w-8 text-indigo-400" />}
                    title="High Scalability"
                    description="Built on robust cloud infrastructure to handle exams with thousands of concurrent users seamlessly."
                />
            </div>
        </section>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <Card className="flex flex-col items-start p-6 bg-slate-900/40 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 group backdrop-blur-sm">
            <div className="mb-6 rounded-2xl bg-indigo-500/10 p-4 ring-1 ring-inset ring-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                {icon}
            </div>
            <CardHeader className="p-0 mb-3">
                <CardTitle className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{description}</p>
            </CardContent>
        </Card>
    );
}
