import Link from "next/link";
const links=["About","Contact","Privacy","Terms","Candidate resources","Employer resources","Social media"];
export function PublicFooter(){return <footer className="footer">{links.map(l=><Link key={l} href={l==="About"?"/about":l==="Contact"?"/contact":"/about"}>{l}</Link>)}</footer>}
