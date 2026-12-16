import type { Metadata } from "next";
import { getAllPosts } from "@/lib/mdx";
import BlogCard from "@/components/blog-card";
import AnimatedPageHeader from "@/components/animated-page-header";
import { createMetadata } from "@/lib/metadata";
import PageSchema from "@/components/page-schema";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description:
    "Technical blog posts about full stack development, AI pipelines, payment systems, and software architecture.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageSchema type="CollectionPage" name="Blog" path="/blog" description="Posts on full stack development, AI pipelines, payment systems and software architecture." />
      <AnimatedPageHeader
        label="writing"
        title="Things I have written up."
        shape="stack"
        description="Writing about things I have built and lessons learned along the way."
      />

      {posts.length === 0 ? (
        <p className="text-text-secondary">No posts yet. Check back soon.</p>
      ) : (
        <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
