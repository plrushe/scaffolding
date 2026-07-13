import { JobCard } from "@/components/jobs/JobCard"; import { mockJobs } from "@/data/mock-jobs";
export default function Page(){return <main className="grid">{mockJobs.slice(0,3).map(j=><JobCard key={j.id} job={j}/>)}</main>}
