import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { ProductPhoto } from "@/components/store/product-photo";
import { Button } from "@/components/ui/button";
import { deleteProductImage } from "@/server/admin";
import { getAdminCategories, getAdminProduct } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getAdminProduct(id), getAdminCategories()]);
  if (!product) notFound();

  return (
    <div className="space-y-4">
      <PageHeader title={product.name} />
      {product.images.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {product.images.map((image) => (
            <li key={image.id} className="w-28">
              <ProductPhoto image={image} />
              <form action={deleteProductImage}>
                <input type="hidden" name="imageId" value={image.id} />
                <Button type="submit" variant="destructive" className="mt-1 w-full">Remove</Button>
              </form>
            </li>
          ))}
        </ul>
      )}
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
