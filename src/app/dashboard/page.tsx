import Link from "next/link";
import { BarChart3, Users, AlertTriangle, ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
    return (
        <div className="min-h-screen flex flex-col bg-muted/20">
            <header className="bg-background border-b border-border/40 px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <span className="text-primary">JusticeLine</span>
                    <span className="text-muted-foreground font-normal text-sm">/ Org Dashboard</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">Admin View</span>
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        A
                    </div>
                </div>
            </header>

            <main className="flex-1 p-6 space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatsCard title="Total Complaints" value="1,284" change="+12% from last month" icon={BarChart3} />
                    <StatsCard title="Active Campaigns" value="12" change="3 new patterns detected" icon={Users} />
                    <StatsCard title="Critical Safety Issues" value="48" change="+5% vs avg" icon={AlertTriangle} urgent />
                    <StatsCard title="Actionable Cases" value="856" change="67% conversion rate" icon={ArrowUpRight} />
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                    <div className="col-span-4 bg-background border border-border/40 rounded-xl p-6 shadow-sm">
                        <h3 className="font-semibold mb-4">Emerging Collective Patterns</h3>
                        <div className="space-y-4">
                            <PatternRow
                                employer="Amazon Fulfillment Center #4"
                                issue="Unpaid Wait Time (Security Checks)"
                                count={34}
                                trend="up"
                            />
                            <PatternRow
                                employer="Starbucks (District 5)"
                                issue="Schedule Retaliation"
                                count={12}
                                trend="up"
                            />
                            <PatternRow
                                employer="Construction Site B (Downtown)"
                                issue="Lack of PPE / Fall Protection"
                                count={8}
                                trend="new"
                            />
                        </div>
                    </div>

                    <div className="col-span-3 bg-background border border-border/40 rounded-xl p-6 shadow-sm">
                        <h3 className="font-semibold mb-4">Recent Intake Stream</h3>
                        <div className="space-y-4">
                            <IntakeItem
                                time="2m ago"
                                type="Wage Theft"
                                status="analyzing"
                            />
                            <IntakeItem
                                time="15m ago"
                                type="Safety Violation"
                                status="actionable"
                            />
                            <IntakeItem
                                time="42m ago"
                                type="Discrimination"
                                status="needs_review"
                            />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatsCard({ title, value, change, icon: Icon, urgent }: any) {
    return (
        <div className="p-6 rounded-xl bg-background border border-border/40 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{title}</span>
                <Icon className={cn("h-4 w-4 text-muted-foreground", urgent && "text-red-500")} />
            </div>
            <div className="text-2xl font-bold">{value}</div>
            <p className={cn("text-xs text-muted-foreground", urgent && "text-red-500 font-medium")}>{change}</p>
        </div>
    )
}

function PatternRow({ employer, issue, count, trend }: any) {
    return (
        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border/30">
            <div className="space-y-1">
                <div className="font-medium text-sm flex items-center gap-2">
                    {employer}
                    {trend === 'new' && <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-500 uppercase font-bold">New</span>}
                </div>
                <div className="text-xs text-muted-foreground">{issue}</div>
            </div>
            <div className="flex items-center gap-2">
                <div className="text-right">
                    <span className="block font-bold text-lg">{count}</span>
                    <span className="text-[10px] uppercase text-muted-foreground">Reports</span>
                </div>
                {trend === 'up' && <ArrowUpRight className="h-4 w-4 text-red-500" />}
            </div>
        </div>
    )
}

function IntakeItem({ time, type, status }: any) {
    const statusColors: any = {
        analyzing: "bg-yellow-500/10 text-yellow-500",
        actionable: "bg-green-500/10 text-green-500",
        needs_review: "bg-red-500/10 text-red-500"
    }

    return (
        <div className="flex items-center justify-between py-2 border-b border-border/20 last:border-0">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                    <div className="text-sm font-medium">{type}</div>
                    <div className="text-xs text-muted-foreground">{time}</div>
                </div>
            </div>
            <span className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase", statusColors[status])}>
                {status.replace('_', ' ')}
            </span>
        </div>
    )
}
