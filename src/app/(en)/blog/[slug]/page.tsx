import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogData";
import { BlogPostContent } from "./BlogPostContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.metaTitle.en,
    description: post.metaDescription.en,
    alternates: getLanguageAlternates(`/blog/${post.slug}`, "en"),
    openGraph: {
      title: post.metaTitle.en,
      description: post.metaDescription.en,
      url: `${SITE_CONFIG.baseUrl}/blog/${post.slug}`,
      siteName: SITE_CONFIG.name.en,
      locale: "en_US",
      type: "article",
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title.en }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle.en,
      description: post.metaDescription.en,
      images: [post.image],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return <BlogPostContent post={post} />;
}
