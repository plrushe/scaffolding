import Link from "next/link";
import { TeachRouteLogo } from "@/components/brand/TeachRouteLogo";

const links = ["About", "Contact", "Privacy", "Terms", "Candidate resources", "Employer resources", "Social media"];

export function PublicFooter() {
  return (
    <footer className="footer">
      <TeachRouteLogo variant="icon" className="footer-logo" />
      <nav aria-label="Footer navigation">
        {links.map((label) => (
          <Link key={label} href={label === "About" ? "/about" : label === "Contact" ? "/contact" : "/about"}>
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
