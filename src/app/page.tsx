import Image from "next/image";
import Link from "next/link";
import { PublicFooter } from "@/components/navigation/PublicFooter";
import { PublicNav } from "@/components/navigation/PublicNav";

export default function Home() {
  return (
    <>
      <PublicNav />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">International teacher recruitment, organised</p>
              <h1>TeachRoute connects teachers, recruiters, agencies and schools.</h1>
              <p>An all-in-one recruitment platform for international teachers, recruiters, agencies and schools.</p>
            </div>
            <Image className="hero-logo" src="/brand/teachroute-icon.svg" alt="TeachRoute route marker icon" width={240} height={240} priority />
          </div>
        </section>
        <section className="container split">
          <article className="panel accent journey-card">
            <Image src="/brand/teachroute-icon.svg" alt="" width={64} height={64} />
            <h2>Find teaching jobs</h2>
            <p>Discover international teaching opportunities and manage your applications in one place.</p>
            <div className="actions">
              <Link className="button" href="/auth/candidate/sign-in">Candidate sign in</Link>
              <Link className="button secondary" href="/auth/candidate/register">Candidate registration</Link>
              <Link className="button" href="/jobs">Browse jobs</Link>
            </div>
          </article>
          <article className="panel journey-card">
            <Image src="/brand/teachroute-icon.svg" alt="" width={64} height={64} />
            <h2>Hire international teachers</h2>
            <p>Advertise roles, manage candidates and organise your international recruitment process.</p>
            <div className="actions">
              <Link className="button" href="/auth/recruiter/sign-in">Recruiter sign in</Link>
              <Link className="button" href="/auth/agency/sign-in">Agency sign in</Link>
              <Link className="button" href="/auth/school/sign-in">School sign in</Link>
              <Link className="button secondary" href="/auth/recruiter/register">Employer registration</Link>
            </div>
          </article>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
