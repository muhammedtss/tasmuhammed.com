import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { listPosts } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/server";
import { PageHead } from "@/components/monument/primitives";
import { readMinutes } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.blog.title, description: t.blog.lede };
}

export default async function BlogPage() {
  const [{ locale, t }, posts] = await Promise.all([getDictionary(), listPosts()]);
  const dateFmt = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <PageHead numeral="III" title={t.blog.title} lede={t.blog.lede} coord={[3, 1]} />
      <section className="container pb-24">
        {posts.length === 0 ? (
          <p className="py-20 text-ash">{t.blog.empty}</p>
        ) : (
          <ol className="border-t border-rule">
            {posts.map((post, i) => (
              <li key={post.id} className="border-b border-rule">
                <Link href={`/blog/${post.slug}`} className="group grid gap-6 py-10 md:grid-cols-[80px_minmax(0,1fr)_260px] md:items-center md:gap-10">
                  <span className="label text-ash">{String(i + 1).padStart(2, "0")}.</span>
                  <div>
                    <p className="label flex flex-wrap gap-x-4 gap-y-1 text-ash">
                      <span className="text-signal">{post.category}</span>
                      <time dateTime={post.createdAt.toISOString()}>{dateFmt.format(post.createdAt)}</time>
                      <span>
                        {readMinutes(post.content)} {t.blog.readTime}
                      </span>
                    </p>
                    <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.25rem)] transition-colors group-hover:text-signal">{post.title}</h2>
                    <p className="mt-4 line-clamp-2 max-w-2xl text-sm leading-6 text-bone/80">
                      {post.description || post.content.replace(/[#*_`[\]]/g, "").slice(0, 160)}
                    </p>
                    <span className="label mt-6 inline-flex items-center gap-2 text-bone">
                      {t.blog.read} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  {post.coverImage && (
                    <div className="relative aspect-[4/3] border border-rule">
                      <Image src={post.coverImage} alt="" fill sizes="260px" className="object-cover grayscale transition duration-500 group-hover:grayscale-0" />
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}
