import type { DashboardStatistic } from "@/types";
export function DashboardCard({ stat }: { stat: DashboardStatistic }) { return <article className="stat-card"><p>{stat.label}</p><strong>{stat.value}</strong>{stat.hint && <small>{stat.hint}</small>}</article>; }
