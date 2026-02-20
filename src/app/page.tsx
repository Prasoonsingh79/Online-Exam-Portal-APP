import { Button } from "@/components/ui/button";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import FeatureSection from "@/components/home/FeatureSection";
import PricingSection from "@/components/home/PricingSection";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white selection:bg-indigo-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center pt-24 pb-32 text-center md:pt-40 md:pb-52 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 -z-10 h-full w-full bg-slate-950">
          <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(173,109,244,0.5)] opacity-50 blur-[80px]"></div>
          <div className="absolute bottom-auto right-auto left-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(0,186,235,0.4)] opacity-50 blur-[80px]"></div>
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-300 backdrop-blur-xl">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
              New: AI-Powered Analysis 2.0
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              The Future of <br />
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Secure Testing</span>
            </h1>

            <p className="mx-auto max-w-[800px] text-xl text-slate-400 md:text-2xl leading-relaxed">
              Experience the next generation of online exams. Advanced AI proctoring,
              real-time analytics, and seamless result processing in one beautiful platform.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 pt-4">
              <Link href="/sign-up">
                <Button size="lg" className="h-14 px-8 text-lg font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(99,102,241,0.6)]">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold border-slate-700 bg-slate-900/50 hover:bg-slate-800 text-white transition-all hover:scale-105 backdrop-blur-sm">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-12 text-slate-500 text-sm font-medium">
              <p className="mb-4">TRUSTED BY LEADING INSTITUTIONS</p>
              <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Placeholders for logos */}
                <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> <span className="text-lg font-bold">SecureEd</span></div>
                <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> <span className="text-lg font-bold">UniTech</span></div>
                <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> <span className="text-lg font-bold">GlobalTest</span></div>
                <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> <span className="text-lg font-bold">ExamFlow</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <FeatureSection />

      {/* How It Works Section */}
      <section className="py-24 lg:py-32 relative bg-slate-900/50" id="how-it-works">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">How It Works</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">Get started in minutes with our streamlined 3-step process.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>

            <Step
              number="01"
              title="Create Exam"
              description="Set up your exam with our intuitive builder. Choose question types, set timers, and configure proctoring levels."
            />
            <Step
              number="02"
              title="Students Attempt"
              description="Students take the exam on our secure browser interface. AI monitors for suspicious behavior in real-time."
            />
            <Step
              number="03"
              title="Instant Analytics"
              description="Get immediate results and detailed performance reports. AI provides insights into student strengths and weaknesses."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* CTA Section */}
      <section className="py-32 container mx-auto text-center px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/10 to-transparent -z-10 pointer-events-none"></div>
        <div className="bg-gradient-to-br from-indigo-900/50 to-slate-900/50 border border-indigo-500/20 rounded-3xl p-12 md:p-20 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
          <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[3s] ease-in-out"></div>

          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white relative z-10">Ready to transform your exams?</h2>
          <p className="text-xl mb-10 text-slate-300 max-w-2xl mx-auto relative z-10">Join thousands of educators and institutions delivering secure, fair, and intelligent assessments today.</p>
          <div className="relative z-10">
            <Link href="/sign-up">
              <Button size="lg" className="h-16 px-12 text-xl font-bold bg-white text-indigo-950 hover:bg-indigo-50 shadow-xl transition-all hover:scale-105">
                Get Started Now - It's Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Step({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center relative z-10 group min-h-[250px] p-6 rounded-2xl border border-white/5 bg-slate-800/20 hover:bg-slate-800/40 transition-all hover:-translate-y-2 backdrop-blur-sm">
      <div className="text-6xl font-black text-white/5 group-hover:text-indigo-500/20 transition-colors mb-6">{number}</div>
      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-indigo-400 transition-colors">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  )
}
