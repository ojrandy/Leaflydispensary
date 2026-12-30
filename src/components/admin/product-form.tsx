import { ActionForm } from "@/components/admin/action-form";
import { inputClass } from "@/components/admin/styles";
import { store } from "@/config/store";
import { priceToInput } from "@/lib/admin";
import { saveProduct } from "@/server/admin";

type Product = {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  price: number;
  stock: number;
  thc: number | null;
  cbd: number | null;
  featured: boolean;
  active: boolean;
};

export function ProductForm({ product, categories }: { product?: Product; categories: { id: string; name: string }[] }) {
  return (
    // The key resets the fields to the saved values after a change on the server.
    <ActionForm key={product?.stock} action={saveProduct} submitLabel="Save product" className="max-w-xl space-y-4">
      {product && (
        <>
          <input type="hidden" name="id" value={product.id} />
          <input type="hidden" name="seenStock" value={product.stock} />
        </>
      )}
      <label className="block">
        Name
        <input name="name" defaultValue={product?.name} required maxLength={100} className={inputClass} />
      </label>
      <label className="block">
        Category
        <select name="categoryId" defaultValue={product?.categoryId ?? ""} required className={inputClass}>
          <option value="" disabled>Choose…</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Description
        <textarea name="description" rows={5} maxLength={3000} defaultValue={product?.description} className={inputClass} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          Price ({store.currency})
          <input name="price" inputMode="decimal" required defaultValue={product && priceToInput(product.price, store.currency)} className={inputClass} />
        </label>
        <label className="block">
          Stock
          <input name="stock" inputMode="numeric" required defaultValue={product?.stock ?? 0} className={inputClass} />
        </label>
        <label className="block">
          THC % (optional)
          <input name="thc" inputMode="decimal" defaultValue={product?.thc ?? ""} className={inputClass} />
        </label>
        <label className="block">
          CBD % (optional)
          <input name="cbd" inputMode="decimal" defaultValue={product?.cbd ?? ""} className={inputClass} />
        </label>
      </div>
      <label className="block">
        Add an image (JPG, PNG or WebP, up to 4 MB)
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={inputClass} />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="active" defaultChecked={product?.active ?? true} />
        Visible in the store
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} />
        Featured on the home page
      </label>
    </ActionForm>
  );
}
