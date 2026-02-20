import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, FileText, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
    const stats = [
        { title: "Total Users", value: "1,204", icon: Users, change: "+12%", color: "text-blue-600" },
        { title: "Active Exams", value: "8", icon: FileText, change: "+2", color: "text-green-600" },
        { title: "Pending Approvals", value: "15", icon: AlertTriangle, change: "-5%", color: "text-amber-600" },
        { title: "Proctoring Violations", value: "3", icon: Activity, change: "+1", color: "text-red-600" },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className={cn("h-4 w-4", stat.color)} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className={cn("text-xs font-medium", stat.change.startsWith("+") ? "text-green-600" : "text-red-600")}>
                                {stat.change} from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">No recent activity.</p>
                    </CardContent>
                </Card>
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>System Health</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between py-2 border-b">
                            <span className="text-sm font-medium">Database</span>
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Optimal</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b">
                            <span className="text-sm font-medium">API Latency</span>
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">24ms</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm font-medium">Storage</span>
                            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">45% used</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
