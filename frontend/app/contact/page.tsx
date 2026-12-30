import type { Metadata } from "next";
import { PROFILES } from "@/lib/config";
import { getSite, phoneLink } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Juma Shafara about a project, a data science role, or a course.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ about?: string | string[] }> }) {
  const [{ about }, { profile }] = await Promise.all([searchParams, getSite()]);
  const ways = [["Email", profile.email, `mailto:${profile.email}`], ["Phone", profile.phone, phoneLink(profile.phone)]];

  return (
    <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-4xl md:text-5xl">Send me a message</h1>
        <p className="mt-5 max-w-xl">Write about a project, a data science role, a course, or just to say hello.</p>
        <div className="mt-10 border-t border-line">
          {ways.map(([label, text, href]) => (
            <section key={label} className="border-b border-line py-5">
              <h2 className="text-xl">{label}</h2>
              <p className="mt-1"><a className="link" href={href}>{text}</a></p>
            </section>
          ))}
          <section className="border-b border-line py-5">
            <h2 className="text-xl">Elsewhere</h2>
            <p className="mt-1 flex flex-wrap gap-x-6">
              {PROFILES.map(([label, href]) => <a key={label} className="link" href={href}>{label}</a>)}
            </p>
          </section>
        </div>
      </div>
      <div className="card h-fit"><ContactForm about={typeof about === "string" ? about : undefined} /></div>
    </div>
  );
}
