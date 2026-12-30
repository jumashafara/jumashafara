import Link from "next/link";
import { PROFILES } from "@/lib/config";
import { getSite, phoneLink } from "@/lib/site";
import { Logo } from "./Logo";

const GROUPS = [
  { title: "This site", links: [["Projects", "/projects"], ["Courses", "/courses"], ["Blog", "/blog"], ["CV", "/cv"], ["Contact", "/contact"]] },
  { title: "Elsewhere", links: PROFILES },
  { title: "Teaching", links: [["DATAIDEA", "https://dataidea.org"], ["Data science lessons", "https://science.dataidea.org"]] },
];

export async function Footer() {
  // The footer still shows when the API is down, without the phone and email.
  const profile = await getSite().then((site) => site.profile, () => null);

  return (
    <footer className="no-print black dots border-t-4 border-edge py-14 [--dot:#2b2920] text-base">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-5 max-w-xs">Data scientist and instructor, from Uganda.</p>
          {profile && (
            <p className="mt-5">
              <a className="link" href={phoneLink(profile.phone)}>{profile.phone}</a>
              <br />
              <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          )}
        </div>
        {GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-2 font-bold text-ink">{group.title}</p>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="inline-block py-1.5 hover:text-ink hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
