import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";
import { getAdminCategories } from "@/server/admin-queries";

export const metadata: Metadata = { title: "New product" };

export default async function NewProductPage() {
  const categories = await getAdminCategories();

  return (
    <div className="space-y-4">
      <PageHeader title="New product" />
      {categories.length === 0 ? (
        <p><Link href="/admin/categories" className="underline">Create a category</Link> first.</p>
      ) : (
        <ProductForm categories={categories} />
      )}
    </div>
  );
}
