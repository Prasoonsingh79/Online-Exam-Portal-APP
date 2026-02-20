"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogIn, Menu, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { isSignedIn, user } = useUser();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Check role - assuming public metadata or just basic check for now
    // In a real app, we'd check user.publicMetadata.role
    const role = user?.publicMetadata?.role as string | undefined;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-black/20">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group transition-transform hover:scale-105">
                    <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
                        <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        ProctorAI
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 bg-white/5 px-6 py-2 rounded-full border border-white/5 backdrop-blur-md shadow-inner">
                    <Link href="/#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group">
                        Features
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
                    </Link>
                    <Link href="/#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group">
                        Pricing
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
                    </Link>
                    {isSignedIn && (
                        <Link href="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group">
                            Dashboard
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
                        </Link>
                    )}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    {isSignedIn ? (
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard">
                                <Button variant="ghost" size="sm" className="gap-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-full">
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Button>
                            </Link>
                            <div className="ring-2 ring-white/10 rounded-full p-0.5">
                                <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: "w-9 h-9" } }} />
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/sign-in">
                                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-white/10 rounded-full">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/sign-up">
                                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-6 shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:-translate-y-0.5">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl p-4 space-y-4 shadow-2xl animate-in slide-in-from-top-5">
                    <Link href="/#features" className="block text-sm font-medium p-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        Features
                    </Link>
                    <Link href="/#pricing" className="block text-sm font-medium p-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        Pricing
                    </Link>
                    {isSignedIn && (
                        <Link href="/dashboard" className="block text-sm font-medium p-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                            Dashboard
                        </Link>
                    )}
                    <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                        {isSignedIn ? (
                            <div className="flex items-center justify-between p-2">
                                <UserButton afterSignOutUrl="/" />
                                <span className="text-sm font-medium text-slate-300">
                                    {user.fullName}
                                </span>
                            </div>
                        ) : (
                            <>
                                <Link href="/sign-in" className="w-full">
                                    <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-white/10">
                                        <LogIn className="w-4 h-4 mr-2" />
                                        Sign In
                                    </Button>
                                </Link>
                                <Link href="/sign-up" className="w-full">
                                    <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
