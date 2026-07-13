import Link from "next/link";
import { TeachRouteLogo } from "@/components/brand/TeachRouteLogo";
import { publicNav } from "@/lib/navigation";

export function PublicNav() {
  return (
    <header className="public-nav">
      <TeachRouteLogo />
      <nav aria-label="Primary navigation">
        {publicNav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
