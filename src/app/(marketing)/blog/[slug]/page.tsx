import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { BlogPostContent } from "./_components/BlogPostContent";
import { BLOG_POSTS as posts } from "@/lib/content/blog";

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Blog Post Not Found" };
  return {
    title: post.title,
    description: post.content.slice(0, 155),
    openGraph: { images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();
  return (
    <>
      <BlogPostContent post={post} slug={slug} />
      <CTA />
    </>
  );
}
