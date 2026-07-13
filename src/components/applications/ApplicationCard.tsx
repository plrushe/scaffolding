import type { Application } from "@/types"; import { StatusBadge } from "@/components/ui/StatusBadge";
export function ApplicationCard({ application }: { application: Application }) { return <article className="card"><h3>{application.candidateName}</h3><p>{application.jobTitle}</p><p>Applied {application.appliedAt}</p><StatusBadge>{application.status}</StatusBadge></article>; }
