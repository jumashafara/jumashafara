import type { Metadata } from "next";
import { ListPage } from "@/components/ListPage";
import { ProjectTiles } from "@/components/Tiles";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Data science, web development and teaching projects by Juma Shafara.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const { projects } = await getSite();
  return (
    <ListPage title={<>Things I <em>have built</em></>} intro="Data science, web development and teaching projects.">
      <ProjectTiles projects={projects} />
    </ListPage>
  );
}
