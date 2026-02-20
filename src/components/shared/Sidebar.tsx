"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    LogOut,
    ShieldCheck,
    GraduationCap,
    PlusCircle,
    BarChart,
} from "lucide-react";
import { SignOutButton } from "@clerk/nextjs";

const adminLinks = [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
    { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
];

const teacherLinks = [
    { href: "/dashboard/teacher", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/teacher/exams", label: "My Exams", icon: FileText },
    { href: "/dashboard/teacher/create-exam", label: "Create Exam", icon: PlusCircle },
    { href: "/dashboard/teacher/students", label: "Students", icon: Users },
];

const studentLinks = [
    { href: "/dashboard/student", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/student/exams", label: "My Exams", icon: FileText },
    { href: "/dashboard/student/results", label: "Results", icon: BarChart },
];

export default function Sidebar({ role }: { role: string }) {
    const pathname = usePathname();

    let links = studentLinks;
    if (role === "admin") links = adminLinks;
    if (role === "teacher") links = teacherLinks;

    return (
        <div className="flex h-full w-64 flex-col border-r bg-gray-900 text-white">
            <div className="flex h-16 items-center border-b border-gray-800 px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <ShieldCheck className="w-6 h-6 text-indigo-500" />
                    <span>ProctorAI</span>
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto py-6">
                <nav className="space-y-1 px-3">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                )}
                            >
                                <Icon className="w-5 h-5" />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="border-t border-gray-800 p-4">
                <SignOutButton redirectUrl="/">
                    <button
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </SignOutButton>
            </div>
        </div>
    );
}
