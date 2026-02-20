import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getUserRole, syncUser } from "@/lib/actions/user.actions";

export default async function DashboardPage() {
    const user = await syncUser();

    if (!user) {
        redirect("/sign-in");
    }

    if (user.role === "admin") {
        redirect("/dashboard/admin");
    } else if (user.role === "teacher") {
        redirect("/dashboard/teacher");
    } else {
        redirect("/dashboard/student");
    }
}
