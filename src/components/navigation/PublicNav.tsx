import Link from "next/link"; import { publicNav } from "@/lib/navigation";
export function PublicNav(){return <header className="public-nav"><Link className="logo" href="/">TeachRoute</Link><nav>{publicNav.map(i=><Link key={i.href} href={i.href}>{i.label}</Link>)}</nav></header>}
