import { PlaceholderTable } from "@/components/ui/PlaceholderTable"; import { mockApplications } from "@/data/mock-applications";
export default function Page(){return <PlaceholderTable headers={["Candidate","Job","Date","Stage","Action"]} rows={mockApplications.map(a=>[a.candidateName,a.jobTitle,a.appliedAt,a.stage??a.status,<button disabled key={a.id}>View profile</button>])}/>}
