"use server";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin, signIn, signOut } from "@/lib/auth";
import { collectionDefs, isCollection, type FieldDef } from "@/config/admin-collections";
import { schemas } from "@/lib/admin-schemas";
import { rateLimit } from "@/lib/rate-limit";
import { slugify } from "@/lib/utils";
import { deleteInquiry, deleteStored, getStored, importSeed, listStored, newId, setInquiryStatus, upsertStored, uploadImage } from "@/services/store";
import type { Collection, InquiryStatus } from "@/types";
import { headers } from "next/headers";

export interface FormState { error?: string; fieldErrors?: Record<string, string> }

/* ------------------------------- auth ------------------------------- */
export async function loginAction(_: FormState, formData: FormData): Promise<FormState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rl = rateLimit(`login:${ip}`, 8, 15 * 60_000);
  if (!rl.ok) return { error: `Too many attempts. Try again in ${Math.ceil(rl.retryAfter / 60)} minutes.` };
  const result = await signIn(String(formData.get("email") ?? "").trim(), String(formData.get("password") ?? ""));
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

/* --------------------------- content helpers --------------------------- */
async function editable(collection: string): Promise<Collection> {
  await requireAdmin();
  if (!isCollection(collection)) throw new Error("Unknown collection");
  await importSeed(collection); // first edit converts demo content into editable stored content
  return collection;
}

const expire = (c: Collection) => { updateTag(c); if (c === "categories") updateTag("projects"); };

function parseFields(defs: FieldDef[], fd: FormData) {
  const out: Record<string, unknown> = {};
  for (const f of defs) {
    const raw = fd.get(f.name);
    const str = typeof raw === "string" ? raw : "";
    if (f.type === "checkbox") out[f.name] = raw === "on";
    else if (f.type === "number") out[f.name] = str === "" ? (f.required ? NaN : undefined) : Number(str);
    else if (f.type === "lines" || f.type === "images") out[f.name] = str.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    else out[f.name] = str.trim();
  }
  return out;
}

/** Comparable form of a field: textareas submit CRLF, and empty optional values may be absent. */
const normalise = (v: unknown) => (v === undefined || (Array.isArray(v) && v.length === 0) ? '""' : JSON.stringify(v).replace(/\\r\\n/g, "\\n"));

export async function saveItemAction(_: FormState, formData: FormData): Promise<FormState> {
  const collection = await editable(String(formData.get("_collection")));
  const def = collectionDefs[collection];
  const existingId = String(formData.get("_id") ?? "");
  const isNew = existingId === "" || existingId === "new";

  const values = parseFields(def.fields, formData);

  // Image uploads (server-side; never exposes the service key to the browser)
  try {
    for (const f of def.fields.filter((x) => x.type === "image" || x.type === "images")) {
      const files = formData.getAll(`upload_${f.name}`).filter((x): x is File => x instanceof File && x.size > 0);
      if (!files.length) continue;
      const urls = await Promise.all(files.map(uploadImage));
      values[f.name] = f.type === "image" ? urls[0] : [...(values[f.name] as string[]), ...urls];
    }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Upload failed" };
  }

  // Generated fields
  const titleSource = String(values[def.titleField] ?? "");
  if ("slug" in values && !values.slug) values.slug = slugify(titleSource);
  values.id = isNew ? newId(def.idPrefix) : existingId;

  const parsed = schemas[collection].safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }

  const { items } = await listStored(collection);
  const data = parsed.data as unknown as { id: string; slug?: string };
  if (data.slug && items.some((i) => (i as { slug?: string; id: string }).slug === data.slug && i.id !== data.id)) return { error: "That slug is already in use.", fieldErrors: { slug: "Already in use" } };

  // Move `updatedAt` only when the content really changed. `featured` affects placement, not content.
  let record: object = parsed.data;
  if (collection === "projects" || collection === "posts") {
    const previous = items.find((i) => i.id === data.id) as unknown as Record<string, unknown> | undefined;
    const changed = !previous || Object.entries(parsed.data).some(([k, v]) => k !== "featured" && normalise(v) !== normalise(previous[k]));
    record = { ...parsed.data, updatedAt: changed ? new Date().toISOString().slice(0, 10) : previous.updatedAt };
  }

  try {
    await upsertStored(collection, record as never);
  } catch (e) {
    console.error("[admin] save failed", e);
    return { error: "Saving failed. Check the server logs and your storage configuration." };
  }
  expire(collection);
  redirect(`/admin/${collection}`);
}

export async function deleteItemAction(formData: FormData) {
  const collection = await editable(String(formData.get("collection")));
  const id = String(formData.get("id"));
  if (collection === "categories") {
    const cat = await getStored("categories", id);
    const { items: projects } = await listStored("projects");
    if (cat && projects.some((p) => p.category === cat.slug)) redirect("/admin/categories?error=in-use");
  }
  await deleteStored(collection, id);
  expire(collection);
  redirect(`/admin/${collection}`);
}

export async function togglePublishedAction(formData: FormData) {
  const collection = await editable(String(formData.get("collection")));
  const item = await getStored(collection, String(formData.get("id")));
  if (item && "published" in item) {
    await upsertStored(collection, { ...item, published: !item.published } as never);
    expire(collection);
  }
  redirect(`/admin/${collection}`);
}

export async function toggleFeaturedAction(formData: FormData) {
  await editable("projects");
  const item = await getStored("projects", String(formData.get("id")));
  if (item) {
    await upsertStored("projects", { ...item, featured: !item.featured });
    expire("projects");
  }
  redirect("/admin/projects");
}

/* ------------------------------ inquiries ------------------------------ */
export async function inquiryStatusAction(formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status"));
  if (!["new", "contacted", "archived"].includes(status)) return;
  await setInquiryStatus(String(formData.get("id")), status as InquiryStatus);
  redirect("/admin/inquiries");
}

export async function deleteInquiryAction(formData: FormData) {
  await requireAdmin();
  await deleteInquiry(String(formData.get("id")));
  redirect("/admin/inquiries");
}
