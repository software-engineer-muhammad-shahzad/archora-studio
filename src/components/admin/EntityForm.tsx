"use client";
import { useActionState } from "react";
import { saveItemAction, type FormState } from "@/app/admin/actions";
import type { CollectionDef } from "@/config/admin-collections";
import type { Category, Collection } from "@/types";

const input = "w-full border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-fg aria-[invalid=true]:border-red-600";

function display(value: unknown): string {
  if (Array.isArray(value)) return value.join("\n");
  if (value === undefined || value === null) return "";
  return String(value);
}

export function EntityForm({ collection, def, item, categories }: { collection: Collection; def: CollectionDef; item: Record<string, unknown> | null; categories: Category[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveItemAction, {});
  const defaults: Record<string, unknown> = item ?? { published: false, featured: false, year: 2026, readTime: 5, author: "Archora Studio", date: "2026-01-01" };

  return (
    <form action={action} className="grid max-w-3xl gap-6 sm:grid-cols-2" encType="multipart/form-data">
      <input type="hidden" name="_collection" value={collection} />
      <input type="hidden" name="_id" value={item ? String(item.id) : "new"} />

      {def.fields.map((f) => {
        const err = state.fieldErrors?.[f.name];
        const common = { id: f.name, name: f.name, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${f.name}-err` : undefined } as const;
        const value = defaults[f.name];
        const wide = f.wide || f.type === "textarea" || f.type === "lines" || f.type === "images" || f.type === "image";
        return (
          <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
            {f.type === "checkbox" ? (
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" {...common} defaultChecked={Boolean(value)} className="size-4 accent-[var(--accent)]" />{f.label}</label>
            ) : (
              <>
                <label htmlFor={f.name} className="t-eyebrow mb-2 block text-muted">{f.label}{f.required && " *"}</label>
                {f.type === "textarea" || f.type === "lines" || f.type === "images" ? (
                  <textarea {...common} rows={f.rows ?? (f.type === "images" ? 4 : 5)} defaultValue={display(value)} className={input} />
                ) : f.type === "select" ? (
                  <select {...common} defaultValue={String(value ?? "")} className={input}>
                    <option value="" disabled>Select…</option>
                    {(f.optionsFrom === "categories" ? categories.map((c) => ({ v: c.slug, l: c.label })) : (f.options ?? []).map((o) => ({ v: o, l: o }))).map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
                  </select>
                ) : (
                  <input {...common} type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"} defaultValue={display(value)} className={input} />
                )}
                {(f.type === "image" || f.type === "images") && (
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                    <label className="cursor-pointer underline">Upload {f.type === "images" ? "images" : "image"}
                      <input type="file" name={`upload_${f.name}`} accept="image/jpeg,image/png,image/webp,image/avif" multiple={f.type === "images"} className="ml-2" />
                    </label>
                  </div>
                )}
                {f.type === "image" && typeof value === "string" && value && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={value} alt="" className="mt-3 h-24 w-auto border border-line object-cover" />
                )}
                {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
                {err && <p id={`${f.name}-err`} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">{err}</p>}
              </>
            )}
          </div>
        );
      })}

      {state.error && <p role="alert" className="text-sm text-red-700 sm:col-span-2 dark:text-red-400">{state.error}</p>}
      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className="bg-fg px-6 py-3 text-sm text-bg disabled:opacity-50">{pending ? "Saving…" : `Save ${def.singular.toLowerCase()}`}</button>
        <a href={`/admin/${collection}`} className="border border-line px-6 py-3 text-sm">Cancel</a>
      </div>
    </form>
  );
}
