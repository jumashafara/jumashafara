import type { Metadata } from "next";
import { SITE } from "@/lib/config";
import { getSite, monthYear, period, phoneLink } from "@/lib/site";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "CV",
  description: "The CV of Juma Shafara, data scientist and instructor: experience, education, skills and certificates.",
  alternates: { canonical: "/cv" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 border-t-4 border-edge pt-6">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Entry({ title, sub, when, points = [] }: { title: string; sub: string; when: string; points?: string[] }) {
  return (
    <div className="mt-6">
      <div className="entry-head flex flex-wrap items-baseline justify-between gap-x-6">
        <h3>{title}</h3>
        <p className="text-base text-mute">{when}</p>
      </div>
      <p className="font-semibold">{sub}</p>
      {points.length > 0 && (
        <ul className="mt-2 list-[square] space-y-1.5 pl-5">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
    </div>
  );
}

/** "Programming: Python, JavaScript" as two columns. */
function Pairs({ lines }: { lines: string[] }) {
  return (
    <dl className="mt-4">
      {lines.map((line) => {
        const [name, ...rest] = line.split(": ");
        return (
          <div key={line} className="border-b border-line py-2.5 sm:grid sm:grid-cols-2 sm:gap-6">
            <dt className="font-semibold text-ink">{name}</dt>
            <dd>{rest.join(": ")}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export default async function CvPage() {
  const { profile, jobs, education, certificates, referees } = await getSite();

  return (
    <div className="cv calm wrap max-w-4xl py-12 md:py-20">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl">{profile.name}</h1>
          <p className="mt-2 md:text-xl">{profile.headline}</p>
        </div>
        <PrintButton />
      </div>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-base">
        <a className="link" href={phoneLink(profile.phone)}>{profile.phone}</a>
        <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="link" href={SITE}>{SITE.replace(/^https?:\/\//, "")}</a>
        <a className="link" href="https://github.com/jumashafara">github.com/jumashafara</a>
      </p>
      <p className="mt-6">{profile.summary}</p>

      <Section title="Experience">
        {jobs.map((job) => (
          <Entry key={`${job.organisation}${job.start_date}`} title={job.title} sub={[job.organisation, job.place].filter(Boolean).join(", ")} when={period(job.start_date, job.end_date)} points={job.highlights} />
        ))}
      </Section>
      <Section title="Education">
        {education.map((item) => <Entry key={item.school} title={item.award} sub={item.school} when={`${item.start_year} to ${item.end_year}`} />)}
      </Section>
      <Section title="Skills"><Pairs lines={profile.skills} /></Section>
      <Section title="Certificates">
        {certificates.map((item) => (
          <div key={item.title}>
            <Entry title={item.title} sub={item.issuer} when={item.issued ? monthYear(item.issued) : ""} points={item.topics} />
            {item.url && <p className="mt-2"><a className="link text-base" href={item.url}>Check this certificate</a></p>}
          </div>
        ))}
      </Section>
      <Section title="Languages"><Pairs lines={profile.languages} /></Section>
      <Section title="References">
        {referees.length > 0 && (
          <ul className="mt-4 space-y-2">
            {referees.map((item) => <li key={item.name}><strong className="text-ink">{item.name}</strong>, {item.role}</li>)}
          </ul>
        )}
        <p className="mt-4">{referees.length > 0 ? "Contact details on request." : "Available on request."}</p>
      </Section>
    </div>
  );
}
