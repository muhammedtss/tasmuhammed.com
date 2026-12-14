import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { clapPost } from "@/lib/actions";
import { findPost } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/server";
import { MarkdownRenderer } from "@/components/features/markdown-renderer";
import { ClapButton } from "@/components/features/clap-button";
import { Kicker } from "@/components/monument/primitives";
import { readMinutes } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await findPost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.description ?? undefined };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [post, { locale, t }] = await Promise.all([findPost(slug), getDictionary()]);
  if (!post) notFound();

  const date = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(post.createdAt);

  return (
    <article className="pb-24">
      <header className="border-b border-rule">
        <div className="container grid gap-10 py-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:py-16">
          <div className="rise">
            <Link href="/blog" className="label inline-flex items-center gap-2 text-ash hover:text-bone">
              <ArrowLeft className="h-4 w-4" /> {t.blog.back}
            </Link>
            <Kicker className="mt-10">{post.category}</Kicker>
            <h1 className="display mt-6 text-[clamp(3rem,7vw,6.5rem)]">{post.title}</h1>
            {post.description && <p className="mt-6 max-w-2xl text-lg leading-8 text-bone/85">{post.description}</p>}
            <p className="label mt-8 flex flex-wrap gap-x-6 gap-y-2 text-ash">
              <time dateTime={post.createdAt.toISOString()}>{date}</time>
              <span>
                {readMinutes(post.content)} {t.blog.readTime}
              </span>
            </p>
          </div>
          {post.coverImage && (
            <div className="relative aspect-[4/3] border-2 border-bone">
              <Image src={post.coverImage} alt="" fill priority sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover grayscale" />
            </div>
          )}
        </div>
      </header>

      <div className="container mt-14 max-w-3xl">
        <MarkdownRenderer content={post.content} />

        {post.fromDb && (
          <div className="mt-20 flex flex-col items-center gap-5 border-y border-rule py-12">
            <p className="label text-ash">{t.blog.helpful}</p>
            <ClapButton id={post.id} initialCount={post.claps} onClap={clapPost} />
          </div>
        )}

        {post.tags && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
              .map((tag) => (
                <li key={tag} className="label border border-rule px-3 py-1.5 text-ash">
                  #{tag}
                </li>
              ))}
          </ul>
        )}
      </div>
    </article>
  );
}
