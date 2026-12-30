import Link from "next/link";
import { Prose } from "./Prose";

/** The page of one project, course or post. */
export function Article({ back, title, facts, body, children }: {
  back: [label: string, href: string];
  title: string;
  facts: string[];
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="calm wrap max-w-3xl py-12 md:py-20">
      <p className="text-base"><Link href={back[1]} className="link">{back[0]}</Link></p>
      <h1 className="mt-6 text-4xl md:text-5xl">{title}</h1>
      <p className="mt-5 text-base text-mute">{facts.filter(Boolean).join(" · ")}</p>
      {children && <div className="mt-7 flex flex-wrap gap-4">{children}</div>}
      <div className="mt-10 border-t border-line pt-10"><Prose>{body}</Prose></div>
    </article>
  );
}
