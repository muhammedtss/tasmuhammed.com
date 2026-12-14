import { getPost, getPosts, getStack, getTimeline } from "@/lib/actions";
import { contentPosts } from "@/content/posts";
import { milestones, stackGroups } from "@/content/profile";
import type { Locale } from "@/lib/i18n/dictionaries";

/**
 * Site content = what lives in the repository (src/content) + what was added from the admin
 * panel (database). Repository content comes first; database rows that duplicate it are skipped.
 */

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content: string;
  category: string;
  tags: string | null;
  coverImage: string | null;
  createdAt: Date;
  claps: number;
  /** Only database posts can receive claps (they have a row to update). */
  fromDb: boolean;
  featured: boolean;
};

const key = (s: string) => s.trim().toLocaleLowerCase("tr");

function fromContent(p: (typeof contentPosts)[number]): BlogPost {
  return {
    id: `content:${p.slug}`,
    slug: p.slug,
    title: p.title,
    description: p.description,
    content: p.content,
    category: p.category,
    tags: p.tags,
    coverImage: null,
    createdAt: new Date(`${p.date}T09:00:00Z`),
    claps: 0,
    fromDb: false,
    featured: !!p.featured,
  };
}

export async function listPosts(): Promise<BlogPost[]> {
  const db = await getPosts();
  const ours = contentPosts.map(fromContent);
  const slugs = new Set(ours.map((p) => p.slug));
  const theirs: BlogPost[] = db
    .filter((p) => !slugs.has(p.slug))
    .map((p) => ({ ...p, fromDb: true }));
  // Featured first, then newest; array order breaks ties so repository order is kept.
  return [...ours, ...theirs]
    .map((p, i) => ({ p, i }))
    .sort((a, b) => Number(b.p.featured) - Number(a.p.featured) || b.p.createdAt.getTime() - a.p.createdAt.getTime() || a.i - b.i)
    .map(({ p }) => p);
}

export async function findPost(slug: string): Promise<BlogPost | null> {
  const ours = contentPosts.find((p) => p.slug === slug);
  if (ours) return fromContent(ours);
  const db = await getPost(slug);
  if (!db || !db.published) return null;
  return { ...db, fromDb: true };
}

export type StackGroup = { category: string; items: { name: string; level: string }[] };

export async function listStack(locale: Locale): Promise<StackGroup[]> {
  const groups: StackGroup[] = stackGroups.map((g) => ({
    category: g.category[locale],
    items: g.items.map((i) => ({ name: typeof i.name === "string" ? i.name : i.name[locale], level: i.level })),
  }));
  const known = new Set(
    stackGroups.flatMap((g) => g.items.flatMap((i) => (typeof i.name === "string" ? [key(i.name)] : [key(i.name.tr), key(i.name.en)])))
  );
  for (const row of await getStack()) {
    if (known.has(key(row.name))) continue;
    known.add(key(row.name));
    let group = groups.find((g) => key(g.category) === key(row.category));
    if (!group) groups.push((group = { category: row.category, items: [] }));
    group.items.push({ name: row.name, level: row.level });
  }
  return groups;
}

export type Milestone = { id: string; year: string; title: string; description: string };

export async function listMilestones(locale: Locale): Promise<Milestone[]> {
  const ours = milestones.map((m, i) => ({ id: `m${i}`, year: m.year, title: m.title[locale], description: m.description[locale], k: `${m.year}|${key(m.title.tr)}` }));
  const known = new Set(ours.map((m) => m.k));
  const theirs = (await getTimeline())
    .filter((t) => !known.has(`${t.year}|${key(t.title)}`))
    .map((t) => ({ id: t.id, year: String(t.year), title: t.title, description: t.description, k: "" }));
  return [...ours, ...theirs]
    .map((m, i) => ({ m, i }))
    .sort((a, b) => Number(b.m.year) - Number(a.m.year) || a.i - b.i)
    .map(({ m: { k: _k, ...rest } }) => rest);
}
