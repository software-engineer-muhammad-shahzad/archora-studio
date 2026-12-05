import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { backendMode } from "@/lib/env";
import { supabaseAdmin, supabaseAnon } from "@/services/supabase";
import { seedCategories } from "@/data/categories";
import { seedPosts } from "@/data/posts";
import { seedProjects } from "@/data/projects";
import { seedTestimonials } from "@/data/testimonials";
import type { Collection, CollectionMap, Inquiry, InquiryStatus } from "@/types";

/**
 * Persistence layer. Two interchangeable backends:
 *  - Supabase (`content_items` + `inquiries` tables, see supabase/schema.sql)
 *  - Local JSON file (`.data/store.json`) for demonstration/development
 * Demo seed content from /src/data is served whenever a collection has no stored items.
 */

const seeds: { [C in Collection]: CollectionMap[C][] } = {
  projects: seedProjects,
  posts: seedPosts,
  testimonials: seedTestimonials,
  categories: seedCategories,
};

interface LocalDb {
  content: Partial<Record<Collection, Record<string, unknown>>>;
  inquiries: Inquiry[];
}

const FILE = path.join(process.cwd(), ".data", "store.json");

async function readLocal(): Promise<LocalDb> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as LocalDb;
  } catch {
    return { content: {}, inquiries: [] };
  }
}

async function writeLocal(db: LocalDb) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(db, null, 2), "utf8");
}

type Item = { id: string; published?: boolean };

export interface ListResult<C extends Collection> {
  items: CollectionMap[C][];
  /** true when no stored items exist and demo seed content is being returned */
  isSeed: boolean;
}

export async function listStored<C extends Collection>(collection: C, opts: { publishedOnly?: boolean } = {}): Promise<ListResult<C>> {
  let items: CollectionMap[C][] = [];
  try {
    if (backendMode === "supabase") {
      const client = opts.publishedOnly ? supabaseAnon() : supabaseAdmin();
      let q = client.from("content_items").select("data").eq("collection", collection);
      if (opts.publishedOnly) q = q.eq("published", true);
      const { data, error } = await q;
      if (error) throw error;
      items = (data ?? []).map((r) => r.data as CollectionMap[C]);
    } else if (backendMode === "local") {
      const db = await readLocal();
      items = Object.values(db.content[collection] ?? {}) as CollectionMap[C][];
    }
  } catch (err) {
    console.error(`[store] failed to read "${collection}", falling back to demo content`, err);
  }

  const stored = items.length > 0 || (await hasStored(collection));
  if (!stored) {
    const seed = seeds[collection] as CollectionMap[C][];
    return { items: opts.publishedOnly ? seed.filter((i) => (i as Item).published !== false) : seed, isSeed: true };
  }
  if (opts.publishedOnly) items = items.filter((i) => (i as Item).published !== false);
  return { items, isSeed: false };
}

async function hasStored(collection: Collection): Promise<boolean> {
  try {
    if (backendMode === "supabase") {
      const { count } = await supabaseAdmin().from("content_items").select("id", { count: "exact", head: true }).eq("collection", collection);
      return (count ?? 0) > 0;
    }
    if (backendMode === "local") {
      const db = await readLocal();
      return Object.keys(db.content[collection] ?? {}).length > 0;
    }
  } catch {
    /* ignore */
  }
  return false;
}

export async function getStored<C extends Collection>(collection: C, id: string): Promise<CollectionMap[C] | null> {
  const { items } = await listStored(collection);
  return (items.find((i) => (i as Item).id === id) as CollectionMap[C] | undefined) ?? null;
}

export function assertWritable() {
  if (backendMode === "none") throw new Error("No storage backend configured. Configure Supabase or enable the local demo store.");
}

export async function upsertStored<C extends Collection>(collection: C, item: CollectionMap[C]) {
  assertWritable();
  const i = item as unknown as Item;
  if (backendMode === "supabase") {
    const { error } = await supabaseAdmin()
      .from("content_items")
      .upsert({ collection, id: i.id, data: item, published: i.published ?? true, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
    if (error) throw error;
    return;
  }
  const db = await readLocal();
  (db.content[collection] ??= {}) as Record<string, unknown>;
  (db.content[collection] as Record<string, unknown>)[i.id] = item;
  await writeLocal(db);
}

export async function deleteStored(collection: Collection, id: string) {
  assertWritable();
  if (backendMode === "supabase") {
    const { error } = await supabaseAdmin().from("content_items").delete().eq("collection", collection).eq("id", id);
    if (error) throw error;
    return;
  }
  const db = await readLocal();
  if (db.content[collection]) delete (db.content[collection] as Record<string, unknown>)[id];
  await writeLocal(db);
}

/** Copy the demo seed into the store so it can be edited. No-op if items already exist. */
export async function importSeed(collection: Collection) {
  if (await hasStored(collection)) return;
  for (const item of seeds[collection]) await upsertStored(collection, item as never);
}

export function newId(prefix: string) {
  return `${prefix}-${randomUUID().slice(0, 8)}`;
}

/* ------------------------------ Inquiries ------------------------------ */

export type NewInquiry = Omit<Inquiry, "id" | "createdAt" | "status">;

export async function saveInquiry(input: NewInquiry): Promise<void> {
  assertWritable();
  const inquiry: Inquiry = { ...input, id: randomUUID(), createdAt: new Date().toISOString(), status: "new" };
  if (backendMode === "supabase") {
    const { error } = await supabaseAdmin().from("inquiries").insert({
      id: inquiry.id, created_at: inquiry.createdAt, status: inquiry.status, full_name: inquiry.fullName, email: inquiry.email, phone: inquiry.phone,
      project_type: inquiry.projectType, budget: inquiry.budget, location: inquiry.location, timeline: inquiry.timeline, message: inquiry.message,
    });
    if (error) throw error;
    return;
  }
  const db = await readLocal();
  db.inquiries.unshift(inquiry);
  await writeLocal(db);
}

export async function listInquiries(): Promise<Inquiry[]> {
  if (backendMode === "supabase") {
    const { data, error } = await supabaseAdmin().from("inquiries").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((r) => ({
      id: r.id, createdAt: r.created_at, status: r.status, fullName: r.full_name, email: r.email, phone: r.phone,
      projectType: r.project_type, budget: r.budget, location: r.location, timeline: r.timeline, message: r.message,
    }));
  }
  if (backendMode === "local") return (await readLocal()).inquiries;
  return [];
}

export async function setInquiryStatus(id: string, status: InquiryStatus) {
  assertWritable();
  if (backendMode === "supabase") {
    const { error } = await supabaseAdmin().from("inquiries").update({ status }).eq("id", id);
    if (error) throw error;
    return;
  }
  const db = await readLocal();
  const row = db.inquiries.find((i) => i.id === id);
  if (row) row.status = status;
  await writeLocal(db);
}

export async function deleteInquiry(id: string) {
  assertWritable();
  if (backendMode === "supabase") {
    const { error } = await supabaseAdmin().from("inquiries").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  const db = await readLocal();
  db.inquiries = db.inquiries.filter((i) => i.id !== id);
  await writeLocal(db);
}

/* ------------------------------ Media upload ------------------------------ */

export async function uploadImage(file: File): Promise<string> {
  assertWritable();
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  if (!allowed.includes(file.type)) throw new Error("Unsupported image type");
  if (file.size > 8 * 1024 * 1024) throw new Error("Image exceeds 8 MB");
  const ext = file.type.split("/")[1];
  const name = `${Date.now()}-${randomUUID().slice(0, 6)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  if (backendMode === "supabase") {
    const sb = supabaseAdmin();
    const { error } = await sb.storage.from("media").upload(name, buf, { contentType: file.type, upsert: false });
    if (error) throw error;
    return sb.storage.from("media").getPublicUrl(name).data.publicUrl;
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buf);
  return `/uploads/${name}`;
}
