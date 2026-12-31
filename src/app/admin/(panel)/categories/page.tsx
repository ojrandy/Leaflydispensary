import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { ActionForm } from "@/components/admin/action-form";
import { cardClass, inputClass } from "@/components/admin/styles";
import { saveCategory } from "@/server/admin";
import { getAdminCategories } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Categories" };

function Fields({ name, position }: { name?: string; position: number }) {
  return (
    <div className="grid grid-cols-[1fr_80px] gap-3">
      <label className="block">
        Name
        <input name="name" defaultValue={name} required maxLength={60} className={inputClass} />
      </label>
      <label className="block">
        Order
        <input name="position" inputMode="numeric" defaultValue={position} required className={inputClass} />
      </label>
    </div>
  );
}

export default async function CategoriesPage() {
  const categories = await getAdminCategories();

  return (
    <div className="max-w-xl space-y-4">
      <PageHeader title="Categories" description="Group products and set the order they appear in." />
      {categories.map((c) => (
        <ActionForm key={c.id} action={saveCategory} submitLabel="Save" className={`${cardClass} space-y-3`}>
          <input type="hidden" name="id" value={c.id} />
          <Fields name={c.name} position={c.position} />
          <p className="text-sm text-muted-foreground">{c._count.products} products</p>
        </ActionForm>
      ))}
      <h2 className="font-heading text-xl">New category</h2>
      <ActionForm key={categories.length} action={saveCategory} submitLabel="Add category" className={`${cardClass} space-y-3`}>
        <Fields position={categories.length} />
      </ActionForm>
    </div>
  );
}
