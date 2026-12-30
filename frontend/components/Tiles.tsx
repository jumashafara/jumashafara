import Link from "next/link";
import { longDate, type Course, type Post, type Project } from "@/lib/site";

/** A comic panel that is a link, with a caption box on its top edge. */
function Tile({ href, pill, title, text, note }: { href: string; pill: string; title: string; text: string; note: string }) {
  return (
    <li>
      <Link href={href} className="tile relative flex h-full flex-col pt-9 transition-colors hover:bg-signal hover:text-black hover:[--ink:#0a0b0e] hover:[--mute:#0a0b0e] md:pt-10">
        <span className="pill absolute -top-5 left-4">{pill}</span>
        <span className="text-2xl leading-tight font-black tracking-tight text-ink">{title}</span>
        <span className="mt-2 mb-5 block">{text}</span>
        <span className="mt-auto block text-base text-mute">{note}</span>
      </Link>
    </li>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => (
  <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3">{children}</ul>
);

export const ProjectTiles = ({ projects }: { projects: Project[] }) => (
  <Grid>
    {projects.map((p) => <Tile key={p.slug} href={`/projects/${p.slug}`} pill={p.technologies[0] ?? "Project"} title={p.title} text={p.summary} note={p.technologies.slice(1).join(", ")} />)}
  </Grid>
);

export const CourseTiles = ({ courses }: { courses: Course[] }) => (
  <Grid>
    {courses.map((c) => <Tile key={c.slug} href={`/courses/${c.slug}`} pill={`${c.level}, ${c.duration}`} title={c.title} text={c.summary} note={c.topics.join(", ")} />)}
  </Grid>
);

export const PostTiles = ({ posts }: { posts: Post[] }) => (
  <Grid>
    {posts.map((p) => <Tile key={p.slug} href={`/blog/${p.slug}`} pill={longDate(p.date)} title={p.title} text={p.summary} note={p.categories.join(", ")} />)}
  </Grid>
);
