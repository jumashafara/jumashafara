import type { Metadata } from "next";
import { ListPage } from "@/components/ListPage";
import { PostTiles } from "@/components/Tiles";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes by Juma Shafara on data science, programming and learning.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const { posts } = await getSite();
  return (
    <ListPage title={<>Notes on data <em>and learning</em></>} intro="Tutorials and thoughts on data science, programming and how people learn.">
      <PostTiles posts={posts} />
    </ListPage>
  );
}
