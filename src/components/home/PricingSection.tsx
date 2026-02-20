import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function PricingSection() {
    return (
        <section className="container mx-auto px-4 py-24 md:px-6 lg:py-32 relative z-10" id="pricing">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none"></div>

            <div className="mb-20 text-center relative z-20">
                <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase mb-3 block">Simple, Transparent Pricing</span>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">Choose Your Plan</h2>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Start for free and scale as you grow. No hidden fees. Just powerful tools.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative z-20">
                {/* Free Plan */}
                <PricingCard
                    title="Starter"
                    price="$0"
                    description="Perfect for individual teachers and small classes."
                    features={[
                        "Up to 50 Students",
                        "5 Exams per Month",
                        "Basic AI Proctoring",
                        "Email Support",
                        "Manual Grading"
                    ]}
                    buttonText="Get Started"
                    buttonVariant="outline"
                />

                {/* Pro Plan */}
                <PricingCard
                    title="Pro Institute"
                    price="$49"
                    period="/month"
                    description="For growing institutions requiring advanced features."
                    features={[
                        "Unlimited Students",
                        "Unlimited Exams",
                        "Advanced AI Analysis",
                        "Priority Support",
                        "Auto-Grading for Descriptive",
                        "Custom Branding",
                        "API Access"
                    ]}
                    buttonText="Start Free Trial"
                    buttonVariant="default"
                    popular
                />

                {/* Enterprise Plan */}
                <PricingCard
                    title="Enterprise"
                    price="Custom"
                    description="Tailored solutions for large universities and organizations."
                    features={[
                        "Dedicated Account Manager",
                        "On-Premise Deployment",
                        "SLA Support",
                        "Custom Integrations",
                        "Advanced Security Compliance",
                        "24/7 Phone Support"
                    ]}
                    buttonText="Contact Sales"
                    buttonVariant="outline"
                />
            </div>
        </section>
    );
}

function PricingCard({
    title,
    price,
    period,
    description,
    features,
    buttonText,
    buttonVariant = "default",
    popular = false
}: {
    title: string;
    price: string;
    period?: string;
    description: string;
    features: string[];
    buttonText: string;
    buttonVariant?: "default" | "outline" | "secondary" | "ghost" | "link";
    popular?: boolean;
}) {
    return (
        <Card className={`flex flex-col relative transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 
      ${popular
                ? 'bg-slate-900 border-indigo-500 shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)] z-10 scale-105'
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-600 hover:bg-slate-800/80 backdrop-blur-sm'
            }`}>

            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg uppercase">
                    Most Popular
                </div>
            )}

            <CardHeader>
                <CardTitle className={`text-2xl font-bold ${popular ? 'text-indigo-400' : 'text-white'}`}>{title}</CardTitle>
                <div className="mt-4 flex items-baseline text-5xl font-extrabold tracking-tight text-white">
                    {price}
                    {period && <span className="ml-1 text-lg font-medium text-slate-500">{period}</span>}
                </div>
                <CardDescription className="mt-2 text-slate-400 text-sm leading-relaxed">{description}</CardDescription>
            </CardHeader>

            <CardContent className="flex-1">
                <ul className="space-y-4 py-4">
                    {features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm md:text-base">
                            <div className={`mt-0.5 mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${popular ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                <Check className="h-3.5 w-3.5" />
                            </div>
                            <span className="text-slate-300 hover:text-white transition-colors">{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>

            <CardFooter className="pt-6 border-t border-slate-800/50 mt-auto">
                <Button
                    className={`w-full h-12 text-base font-semibold transition-all ${popular
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                        }`}
                    variant="outline" // Base variant controlled by strict className styles above
                >
                    {buttonText}
                </Button>
            </CardFooter>
        </Card>
    );
}
