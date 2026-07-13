import { PlaceholderTable } from "@/components/ui/PlaceholderTable"; import { mockApplications } from "@/data/mock-applications";
export default function Page(){return <main><h2>Applications</h2><PlaceholderTable headers={["Job","Date","Status"]} rows={mockApplications.map(a=>[a.jobTitle,a.appliedAt,a.status])}/></main>}
