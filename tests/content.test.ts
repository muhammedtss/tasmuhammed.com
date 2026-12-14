import { test } from "node:test";
import assert from "node:assert/strict";
import { contentPosts } from "@/content/posts";
import { milestones, stackGroups } from "@/content/profile";
import { curatedProjects, mergeProjects } from "@/lib/projects";
import { dictionaries } from "@/lib/i18n/dictionaries";

test("blog slugs are unique, URL-safe ASCII", () => {
  const slugs = contentPosts.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, s);
});

test("every blog post has a title, description, valid date and body", () => {
  for (const p of contentPosts) {
    assert.ok(p.title.trim() && p.description.trim() && p.content.trim().length > 200, p.slug);
    assert.ok(!Number.isNaN(new Date(`${p.date}T00:00:00Z`).getTime()), `${p.slug}: date`);
  }
});

test("links inside posts are https or site-relative", () => {
  for (const p of contentPosts) {
    for (const [, href] of p.content.matchAll(/\]\(([^)]+)\)/g)) {
      assert.ok(href.startsWith("https://") || href.startsWith("/"), `${p.slug}: ${href}`);
    }
  }
});

test("projects have both languages and at least one link", () => {
  for (const locale of ["tr", "en"] as const) {
    const list = curatedProjects(locale);
    assert.equal(new Set(list.map((p) => p.id)).size, list.length);
    for (const p of list) {
      assert.ok(p.description.trim() && p.kind?.trim(), `${locale} ${p.id}`);
      assert.ok(p.repoUrl || p.demoUrl, `${p.id}: no link`);
      for (const url of [p.repoUrl, p.demoUrl]) if (url) assert.match(url, /^https:\/\//);
    }
  }
});

test("admin projects with a curated title are not listed twice", () => {
  const merged = mergeProjects("tr", [
    { id: "db1", title: "acil protokol", description: "x", tags: "" },
    { id: "db2", title: "Yeni Proje", description: "y", tags: "" },
  ]);
  assert.equal(merged.filter((p) => p.title.toLocaleLowerCase("tr") === "acil protokol").length, 1);
  assert.ok(merged.some((p) => p.id === "db2"));
});

test("stack and roadmap have text in both languages", () => {
  for (const g of stackGroups) {
    assert.ok(g.category.tr && g.category.en);
    for (const i of g.items) {
      if (typeof i.name !== "string") assert.ok(i.name.tr && i.name.en);
      assert.ok(["Beginner", "Intermediate", "Advanced", "Expert"].includes(i.level));
    }
  }
  for (const m of milestones) {
    assert.match(m.year, /^\d{4}$/);
    assert.ok(m.title.tr && m.title.en && m.description.tr && m.description.en);
  }
});

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.length ? ["array", shape(v[0])] : ["array"];
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape((v as Record<string, unknown>)[k])]));
  return typeof v;
}

test("Turkish and English dictionaries have the same keys", () => {
  const { levels: _a, ...trStack } = dictionaries.tr.stack;
  const { levels: _b, ...enStack } = dictionaries.en.stack;
  assert.deepEqual(shape({ ...dictionaries.tr, stack: trStack }), shape({ ...dictionaries.en, stack: enStack }));
});
