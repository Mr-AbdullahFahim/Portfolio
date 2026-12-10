import PageHeader from "../components/PageHeader";
import BlogExplorer from "../components/blog/BlogExplorer";
import { blogPosts } from "./data";
import { pageCopy } from "@/data/site";

export const metadata = { title: "Blog", description: pageCopy.blog.body };

export default function BlogList() {
  return (
    <>
      <PageHeader title={pageCopy.blog.title} body={pageCopy.blog.body} />
      <BlogExplorer posts={blogPosts} />
    </>
  );
}
