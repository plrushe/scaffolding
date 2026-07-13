import { DashboardCard } from "@/components/dashboard/DashboardCard"; import { dashboardStats } from "@/data/mock-dashboard-data";
export default function Page(){return <main className="grid">{dashboardStats.recruiter.map(s=><DashboardCard key={s.label} stat={s}/>)}</main>}
