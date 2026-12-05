import { notFound } from "next/navigation";
import { EntityForm } from "@/components/admin/EntityForm";
import { collectionDefs, isCollection } from "@/config/admin-collections";
import { getStored, listStored } from "@/services/store";

export default async function EditPage({ params }: PageProps<"/admin/[collection]/[id]">) {
  const { collection, id } = await params;
  if (!isCollection(collection)) notFound();
  const def = collectionDefs[collection];
  const [item, cats] = await Promise.all([id === "new" ? null : getStored(collection, id), listStored("categories")]);
  if (id !== "new" && !item) notFound();
  return (
    <div>
      <h1 className="t-h2 mb-8">{id === "new" ? `New ${def.singular.toLowerCase()}` : `Edit ${def.singular.toLowerCase()}`}</h1>
      <EntityForm collection={collection} def={def} item={item as Record<string, unknown> | null} categories={cats.items} />
    </div>
  );
}
