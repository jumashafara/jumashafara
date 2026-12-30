import type { Metadata } from "next";
import { ListPage } from "@/components/ListPage";
import { CourseTiles } from "@/components/Tiles";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Courses",
  description: "Python, data analysis, machine learning, deep learning and web development courses by Juma Shafara.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const { courses } = await getSite();
  return (
    <ListPage title={<>Courses <em>I teach</em></>} intro="From a first line of Python to deep learning and full-stack web development.">
      <CourseTiles courses={courses} />
      <p className="mt-12 max-w-xl">
        My live classes run at DATAIDEA. <a className="link" href="https://dataidea.org">See dates and prices</a>
      </p>
    </ListPage>
  );
}
