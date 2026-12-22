import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogData";
import { BlogPostContent } from "@/app/(en)/blog/[slug]/BlogPostContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.metaTitle.ar,
    description: post.metaDescription.ar,
    alternates: getLanguageAlternates(`/blog/${post.slug}`, "ar"),
    openGraph: {
      title: post.metaTitle.ar,
      description: post.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/blog/${post.slug}`,
      siteName: SITE_CONFIG.name.ar,
      locale: "ar_SA",
      type: "article",
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title.ar }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle.ar,
      description: post.metaDescription.ar,
      images: [post.image],
    },
  };
}

export default function ArabicBlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return <BlogPostContent post={post} />;
}
