import Image from "next/image";
import Link from "next/link";
import { Burst } from "@/components/Burst";
import { Prose } from "@/components/Prose";
import { PostTiles, ProjectTiles } from "@/components/Tiles";
import { ORGANISATIONS } from "@/lib/organisations";
import { getSite, period } from "@/lib/site";

// From the CV.
const RESULTS = [
  { number: "2x", text: <>the targeted traffic, after I led the rebuild of <a className="link" href="https://www.cepa.or.ug">CEPA&apos;s websites</a></> },
  { number: "2", text: <>AI chatbots answering questions, for <a className="link" href="https://www.cepa.or.ug">CEPA</a> and <a className="link" href="https://www.parliamentwatch.ug">Parliament Watch</a></> },
  { number: "100s", text: <>of learners taught programming and data science at Refactory</> },
  { number: "5+", text: <>years building machine learning models, data pipelines and web applications</> },
];

const WHAT_I_DO = [
  { title: "Data science", text: "Predictive models, statistical analysis and dashboards that help people decide.", link: ["See my projects", "/projects"] },
  { title: "Teaching", text: "Programming and data science, for hundreds of learners at different levels.", link: ["See the courses", "/courses"] },
  { title: "Web development", text: "Full-stack web applications and automation tools, with Django and React.", link: ["See my experience", "/cv"] },
  { title: "Writing", text: "Tutorials and notes on data science, programming and learning.", link: ["Read the blog", "/blog"] },
];

export default async function Home() {
  const { profile, jobs, projects, posts, comments = [] } = await getSite();
  const groups = [
    { label: "Now", list: jobs.filter((job) => !job.end_date) },
    { label: "Before", list: jobs.filter((job) => job.end_date) },
  ].filter(({ list }) => list.length > 0);

  return (
    <>
      <section className="slant">
        <div className="khaki dots">
          {/* The slant cuts the bottom of the portrait. */}
          <div className="wrap grid items-center gap-12 pt-12 md:pt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="lg:pb-16">
              <p className="pill enter-pill relative z-10 ml-5 bg-ground">Hello, I am {profile.name}</p>
              <div className="bubble enter-bubble lg:[--tail:84%] -mt-4 bg-ground pt-9 md:pt-11">
                <h1 className="text-[2.1rem] min-[390px]:text-[2.35rem] sm:text-6xl lg:text-5xl xl:text-6xl">
                  I build AI tools people use, <em>and teach others to do it</em>
                </h1>
                <p className="mt-5 max-w-xl md:text-xl">
                  Data scientist at Raising the Village, and instructor at Refactory and DATAIDEA. I turn data into chatbots, machine learning models and web applications.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact" className="btn btn-primary">Send me a message</Link>
                <Link href="/cv" className="btn btn-outline">Read my CV</Link>
              </div>
            </div>
            <div className="relative mx-auto -mb-[5vw] w-full max-w-xs self-end sm:max-w-sm lg:max-w-md">
              <div className="rays" aria-hidden />
              <Image src="/juma.webp" alt="Juma Shafara, drawn as a comic sticker" width={960} height={1184} priority decoding="sync" className="enter-portrait w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 md:pt-16">
        <div className="wrap">
          <h2 className="title" data-pop>The results <em>so far</em></h2>
          <ul className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map(({ number, text }) => (
              <li key={number} data-pop className="flex items-center gap-5 lg:block">
                <Burst className="burst size-32 shrink-0 text-3xl lg:size-40 lg:text-4xl">{number}</Burst>
                <p className="lg:mt-4">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <h2 className="text-xl md:text-2xl">Who I have worked with</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
            {[...new Set(jobs.map((job) => job.organisation))].map((name) => {
              const { logo, url } = ORGANISATIONS[name] ?? {};
              const content = logo ? (
                <span className="relative h-16 w-full">
                  <Image src={logo} alt={name} fill loading="eager" className="object-contain grayscale" />
                </span>
              ) : name;
              const box = "flex h-full min-h-24 items-center justify-center rounded-xl border-[3px] border-edge bg-white p-3 text-center text-sm leading-tight font-bold text-[#0a0b0e]";
              return (
                <li key={name} data-pop>
                  {url ? <a href={url} className={`${box} tilt`}>{content}</a> : <span className={box}>{content}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="about" className="band pt-8 md:pt-12">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="title" data-pop>What I <em>do</em></h2>
            <div className="mt-6"><Prose>{profile.about}</Prose></div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {WHAT_I_DO.map(({ title, text, link: [label, href] }) => (
              <li key={title} data-pop className="tile flex flex-col">
                <h3 className="text-2xl font-black tracking-tight">{title}</h3>
                <p className="mt-2 mb-5">{text}</p>
                <p className="mt-auto"><Link href={href} className="link text-base">{label}</Link></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="band pt-0 md:pt-0">
          <div className="wrap">
            <h2 className="title" data-pop>Things I <em>have built</em></h2>
            <ProjectTiles projects={projects.slice(0, 3)} />
          </div>
        </section>
      )}

      <section className="black dots band border-y-4 border-edge [--dot:#3d3929]">
        <div className="wrap">
          <h2 className="title" data-pop>Where I <em>have worked</em></h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {groups.map(({ label, list }) => (
              <div key={label}>
                <p className="pill">{label}</p>
                <ul className="mt-5 border-t border-line bg-ground">
                  {list.map((job) => (
                    <li key={job.organisation} className="border-b border-line py-4">
                      <h3>{ORGANISATIONS[job.organisation]?.url ? <a className="hover:underline" href={ORGANISATIONS[job.organisation].url}>{job.organisation}</a> : job.organisation}</h3>
                      <p>{job.title}</p>
                      <p className="text-base text-mute">{period(job.start_date, job.end_date)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10"><Link href="/cv" className="btn btn-outline">Read the full CV</Link></p>
        </div>
      </section>

      {comments.length > 0 && (
        <section className="band pb-0 md:pb-0">
          <div className="wrap">
            <h2 className="title" data-pop>What people say <em>on TikTok</em></h2>
            <p className="mt-4 max-w-xl">Comments under <a className="link" href="https://www.tiktok.com/@jumashafara">my videos</a>, in their own words.</p>
            <ul className="mt-10 gap-x-8 md:columns-2 lg:columns-3">
              {comments.map((comment) => (
                <li key={comment.url + comment.author} data-pop className="mb-10 break-inside-avoid pr-2">
                  <figure>
                    <blockquote className="bubble mb-7 font-semibold wrap-anywhere md:p-6">{comment.text}</blockquote>
                    <figcaption className="pl-5 text-base">
                      <strong className="text-ink">{comment.author}</strong>
                      <br />
                      on <a className="link" href={comment.url}>{comment.video}</a>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 className="title" data-pop>From <em>the blog</em></h2>
            <PostTiles posts={posts.slice(0, 3)} />
          </div>
        </section>
      )}

      <section className="band pt-0 md:pt-0">
        <div className="wrap">
          <div data-pop className="card khaki dots dots-corner">
            <h2 className="text-3xl md:text-4xl">Work or learn <em>with me</em></h2>
            <p className="mt-4 max-w-xl">Tell me about your project, a data science role, or what you want to learn.</p>
            <Link href="/contact" className="btn btn-primary mt-7">Send me a message</Link>
          </div>
        </div>
      </section>
    </>
  );
}
