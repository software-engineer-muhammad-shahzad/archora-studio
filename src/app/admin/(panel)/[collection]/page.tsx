import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteItemAction, togglePublishedAction, toggleFeaturedAction } from "../../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { collectionDefs, isCollection } from "@/config/admin-collections";
import { backendMode } from "@/lib/env";
import { listStored } from "@/services/store";

export default async function CollectionPage({ params, searchParams }: PageProps<"/admin/[collection]">) {
  const { collection } = await params;
  if (!isCollection(collection)) notFound();
  const sp = await searchParams;
  const def = collectionDefs[collection];
  const { items, isSeed } = await listStored(collection);
  const btn = "border border-line px-3 py-1.5 text-xs hover:bg-line";

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between gap-4">
        <h1 className="t-h2">{def.label}</h1>
        <Link href={`/admin/${collection}/new`} className="bg-fg px-5 py-2.5 text-sm text-bg">New {def.singular.toLowerCase()}</Link>
      </div>
      {backendMode === "none" && <p role="alert" className="mt-4 text-sm text-red-700">No storage backend configured — changes cannot be saved.</p>}
      {isSeed && <p className="mt-4 border border-line bg-surface p-3 text-sm text-muted">Showing demonstration content. Editing or adding an item copies the demo set into your store so you can manage it.</p>}
      {sp.error === "in-use" && <p role="alert" className="mt-4 text-sm text-red-700">That category is used by projects and can’t be deleted.</p>}

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {items.map((raw) => {
          const item = raw as unknown as Record<string, unknown>;
          const published = def.hasPublished ? Boolean(item.published) : true;
          return (
            <li key={String(item.id)} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{String(item[def.titleField])}</p>
                <p className="truncate text-sm text-muted">{def.subtitleField ? String(item[def.subtitleField] ?? "") : ""}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {def.hasPublished && <span className={`px-2 py-1 text-xs ${published ? "bg-accent/30" : "bg-line"}`}>{published ? "Published" : "Draft"}</span>}
                {def.hasFeatured && Boolean(item.featured) && <span className="bg-accent/30 px-2 py-1 text-xs">Featured</span>}
                <Link href={`/admin/${collection}/${item.id}`} className={btn}>Edit</Link>
                {def.hasPublished && (
                  <form action={togglePublishedAction}><input type="hidden" name="collection" value={collection} /><input type="hidden" name="id" value={String(item.id)} /><button className={btn}>{published ? "Unpublish" : "Publish"}</button></form>
                )}
                {def.hasFeatured && (
                  <form action={toggleFeaturedAction}><input type="hidden" name="id" value={String(item.id)} /><button className={btn}>{item.featured ? "Unfeature" : "Feature"}</button></form>
                )}
                <form action={deleteItemAction}>
                  <input type="hidden" name="collection" value={collection} /><input type="hidden" name="id" value={String(item.id)} />
                  <ConfirmButton message={`Delete “${String(item[def.titleField])}”? This cannot be undone.`} className={`${btn} text-red-700`}>Delete</ConfirmButton>
                </form>
              </div>
            </li>
          );
        })}
      </ul>
      {items.length === 0 && <p className="mt-8 text-muted">Nothing here yet.</p>}
    </div>
  );
}
