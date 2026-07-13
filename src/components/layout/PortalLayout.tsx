import Link from "next/link";
import { TeachRouteLogo } from "@/components/brand/TeachRouteLogo";
import { portalNavigation } from "@/lib/navigation";
import type { UserRole } from "@/types";

export function PortalLayout({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const nav = portalNavigation[role];
  const title = `${role[0].toUpperCase()}${role.slice(1)} portal`;

  return (
    <div className="portal">
      <aside className="sidebar">
        <TeachRouteLogo variant="icon" className="portal-logo" />
        <p className="role">{role} portal</p>
        <nav aria-label={`${role} portal navigation`}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="portal-main">
        <header className="portal-header">
          <div>
            <p className="eyebrow">{role} workspace</p>
            <h1>{title}</h1>
          </div>
          <div className="user-menu">
            <span>Demo user</span>
            <Link className="button secondary" href="/">
              Sign out
            </Link>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
