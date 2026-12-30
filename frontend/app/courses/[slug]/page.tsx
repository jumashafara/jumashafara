import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { getCourse } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.summary,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse((await params).slug);
  if (!course) notFound();
  return (
    <Article back={["All courses", "/courses"]} title={course.title} facts={[course.level, course.duration]} body={course.body}>
      <Link href="/contact?about=teaching" className="btn btn-primary">Ask about this course</Link>
    </Article>
  );
}
