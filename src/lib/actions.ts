"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
// TypeScript'in veritabanı tiplerini tanıması için bunu ekliyoruz
import { Post } from "@prisma/client";

// ==========================================
// 1. BLOG İŞLEMLERİ
// ==========================================

export async function getPosts(): Promise<Post[]> {
  try { 
    return await prisma.post.findMany({ 
      where: { published: true }, 
      orderBy: [
        { featured: 'desc' }, 
        { createdAt: 'desc' }
      ] 
    }); 
  } catch (e) { return []; }
}

export async function getPost(slug: string): Promise<Post | null> {
  try { return await prisma.post.findUnique({ where: { slug } }); } catch (e) { return null; }
}

export async function getPostsAdmin() {
  await requireAdmin();
  try { return await prisma.post.findMany({ orderBy: { createdAt: "desc" } }); } catch (e) { return []; }
}

export async function createPost(formData: FormData) {
  await requireAdmin();
  const title = formData.get("title") as string;
  const description = formData.get("description") as string || "";
  const content = formData.get("content") as string;
  const coverImage = formData.get("coverImage") as string || null;
  const tags = formData.get("tags") as string || "";
  const category = formData.get("category") as string || "General";
  
  const published = formData.get("published") === 'on';
  const featured = formData.get("featured") === 'on';

  // Slug oluşturucu
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  await prisma.post.create({ 
    data: { 
      title, 
      description, 
      content, 
      slug, 
      coverImage, 
      tags, 
      category,
      published,
      featured
    } 
  });
  
  revalidatePath("/blog"); 
  revalidatePath("/admin");
}

export async function updatePost(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string || "";
  const content = formData.get("content") as string;
  const coverImage = formData.get("coverImage") as string || null;
  const tags = formData.get("tags") as string || "";
  const category = formData.get("category") as string || "General";
  
  const published = formData.get("published") === 'on';
  const featured = formData.get("featured") === 'on';

  await prisma.post.update({
    where: { id },
    data: { 
      title, 
      description, 
      content, 
      coverImage, 
      tags, 
      category,
      published,
      featured
    } 
  });
  
  revalidatePath("/blog"); 
  revalidatePath("/admin");
  revalidatePath(`/admin/blog/${id}`);
}

export async function deletePost(id: string) {
  await requireAdmin();
  await prisma.post.delete({ where: { id } });
  revalidatePath("/blog"); 
  revalidatePath("/admin");
}

export async function clapPost(id: string) {
  await prisma.post.update({ where: { id }, data: { claps: { increment: 1 } } });
  revalidatePath("/blog");
}


// ==========================================
// 2. PROJE (LAB) İŞLEMLERİ
// ==========================================

export async function getProjects() {
  try { return await prisma.project.findMany({ orderBy: { createdAt: "desc" } }); } catch (e) { return []; }
}

export async function createProject(formData: FormData) {
  await requireAdmin();
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const tags = formData.get("tags") as string;
  const repoUrl = formData.get("repoUrl") as string;
  const demoUrl = formData.get("demoUrl") as string;
  const imageUrl = formData.get("imageUrl") as string;
  
  await prisma.project.create({ data: { title, description, tags, repoUrl, demoUrl, imageUrl } });
  revalidatePath("/lab"); revalidatePath("/admin");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidatePath("/lab"); revalidatePath("/admin");
}

export async function clapProject(id: string) {
  await prisma.project.update({ where: { id }, data: { claps: { increment: 1 } } });
  revalidatePath("/lab");
}


// ==========================================
// 3. TIMELINE İŞLEMLERİ
// ==========================================

export async function getTimeline() {
  try { return await prisma.timelineItem.findMany({ orderBy: { order: "desc" } }); } catch (e) { return []; }
}

export async function createTimelineItem(formData: FormData) {
  await requireAdmin();
  const year = formData.get("year") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const order = parseInt(formData.get("order") as string) || 0;
  
  await prisma.timelineItem.create({ data: { year, title, description, order } });
  revalidatePath("/roadmap"); revalidatePath("/admin");
}

export async function deleteTimelineItem(id: string) {
  await requireAdmin();
  await prisma.timelineItem.delete({ where: { id } });
  revalidatePath("/roadmap"); revalidatePath("/admin");
}


// ==========================================
// 4. STACK (TEKNOLOJİLER) İŞLEMLERİ
// ==========================================

export async function getStack() {
  try { return await prisma.stackItem.findMany({ orderBy: { category: "asc" } }); } catch (e) { return []; }
}

export async function createStackItem(formData: FormData) {
  await requireAdmin();
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const level = formData.get("level") as string;
  
  await prisma.stackItem.create({ data: { name, category, level } });
  revalidatePath("/stack"); revalidatePath("/admin");
}

export async function deleteStackItem(id: string) {
  await requireAdmin();
  await prisma.stackItem.delete({ where: { id } });
  revalidatePath("/stack"); revalidatePath("/admin");
}


// ==========================================
// 5. GUESTBOOK İŞLEMLERİ
// ==========================================

export async function getGuestbookEntriesPublic() {
  try { return await prisma.guestbookEntry.findMany({ where: { approved: true }, orderBy: { createdAt: "desc" }, take: 50 }); } catch (e) { return []; }
}

export async function getGuestbookEntriesAdmin() {
  await requireAdmin();
  try { return await prisma.guestbookEntry.findMany({ orderBy: { createdAt: "desc" } }); } catch (e) { return []; }
}

export async function createGuestbookEntry(formData: FormData) {
  const author = String(formData.get("author") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  // Public endpoint: enforce the same limits as the form, server-side.
  if (!author || !content || author.length > 40 || content.length > 500) return { error: "Eksik bilgi" };

  try {
    await prisma.guestbookEntry.create({ data: { author, content, approved: false } });
  } catch {
    return { error: "Kaydedilemedi" };
  }
  revalidatePath("/guestbook"); revalidatePath("/admin");
  return { ok: true };
}

export async function toggleGuestbookEntry(id: string, currentStatus: boolean) {
  await requireAdmin();
  await prisma.guestbookEntry.update({ where: { id }, data: { approved: !currentStatus } });
  revalidatePath("/guestbook"); revalidatePath("/admin");
}

export async function deleteGuestbookEntry(id: string) {
  await requireAdmin();
  await prisma.guestbookEntry.delete({ where: { id } });
  revalidatePath("/guestbook"); revalidatePath("/admin");
}


// ==========================================
// 6. SUPPORTERS (TEŞEKKÜRLER)
// ==========================================

export async function getSupporters() {
  try { return await prisma.supporter.findMany({ orderBy: { createdAt: "asc" } }); } catch (e) { return []; }
}

export async function createSupporter(formData: FormData) {
  await requireAdmin();
  const name = formData.get("name") as string;
  const note = formData.get("note") as string;
  const link = formData.get("link") as string;
  
  if (!name) return;
  
  await prisma.supporter.create({ data: { name, note: note || null, link: link || null } });
  revalidatePath("/"); revalidatePath("/admin");
}

export async function deleteSupporter(id: string) {
  await requireAdmin();
  await prisma.supporter.delete({ where: { id } });
  revalidatePath("/"); revalidatePath("/admin");
}


// ==========================================
// 7. PROFİL İŞLEMLERİ
// ==========================================

export async function getProfile() {
  try { return await prisma.profile.findFirst(); } catch (e) { return null; }
}

export async function updateProfile(formData: FormData) {
  await requireAdmin();
  const headline = formData.get("headline") as string;
  const bio = formData.get("bio") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const location = formData.get("location") as string;
  
  const githubUrl = formData.get("githubUrl") as string;
  const linkedinUrl = formData.get("linkedinUrl") as string;
  const twitterUrl = formData.get("twitterUrl") as string;
  const instagramUrl = formData.get("instagramUrl") as string;
  
  const buyMeACoffeeUrl = formData.get("buyMeACoffeeUrl") as string;
  const spotifySong = formData.get("spotifySong") as string;
  const spotifyArtist = formData.get("spotifyArtist") as string;
  const spotifyUrl = formData.get("spotifyUrl") as string;

  const existing = await prisma.profile.findFirst();
  const data = { headline, bio, imageUrl, location, githubUrl, linkedinUrl, twitterUrl, instagramUrl, buyMeACoffeeUrl, spotifySong, spotifyArtist, spotifyUrl };

  if (existing) { await prisma.profile.update({ where: { id: existing.id }, data }); } 
  else { await prisma.profile.create({ data }); }
  
  revalidatePath("/"); revalidatePath("/admin");
}

// ==========================================
// 8. SİSTEM AYARLARI (BAKIM MODU)
// ==========================================

export async function getMaintenanceStatus() {
  try {
    const config = await prisma.systemConfig.findUnique({
      where: { key: "maintenance_mode" },
    });
    return config?.value === "true";
  } catch (e) {
    return false;
  }
}

export async function toggleMaintenanceMode(currentState: boolean) {
  await requireAdmin();
  try {
    await prisma.systemConfig.upsert({
      where: { key: "maintenance_mode" },
      update: { value: String(!currentState) },
      create: { key: "maintenance_mode", value: String(!currentState) },
    });
    
    revalidatePath("/");
    revalidatePath("/admin");
    return !currentState;
  } catch (e) {
    throw new Error("Bakım modu değiştirilemedi");
  }
}