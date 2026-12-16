import Link from "next/link";
import type { BlogPost } from "@/lib/mdx";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full bg-[#070909] p-6 transition hover:bg-[#0c1212] md:p-8">
      <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
        <time dateTime={post.date}>
          {post.updatedOnly ? "Updated " : null}
          {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </time>
        {" · "}{post.readingTime}
      </p>
      <h2 className="mt-3 text-2xl font-medium leading-snug tracking-[-0.02em] transition group-hover:text-teal-200">{post.title}</h2>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/65">{post.description}</p>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-teal-300/80">{post.tags.slice(0, 3).join(" · ")}</p>
    </Link>
  );
}
