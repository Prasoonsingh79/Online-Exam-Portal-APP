import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/shared/Sidebar";
import { getUserRole, syncUser } from "@/lib/actions/user.actions";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    // Sync user with DB on every dashboard access (or use webhook for better performance)
    // For now, this is simpler
    const user = await syncUser();

    if (!user) {
        redirect("/sign-in"); // Should not happen if userId exists
    }

    return (
        <div className="flex h-screen bg-gray-50 print:block print:h-auto print:bg-white">
            <div className="hidden h-full md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-50 print:hidden">
                <Sidebar role={user.role} />
            </div>
            <main className="md:pl-64 flex flex-col w-full h-full print:pl-0 print:h-auto">
                <div className="flex-1 overflow-y-auto p-4 md:p-8 print:overflow-visible print:h-auto print:p-0">
                    {children}
                </div>
            </main>
        </div>
    );
}
