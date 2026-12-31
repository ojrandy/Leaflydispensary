import { ActionForm } from "@/components/admin/action-form";
import { inputClass } from "@/components/admin/styles";
import { store } from "@/config/store";
import { priceToInput } from "@/lib/admin";
import { strainTypes, type StrainType } from "@/lib/product-fields";
import { sizesToText } from "@/lib/variants";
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
  sku: string | null;
  brand: string | null;
  unit: string | null;
  strainType: StrainType;
  salePrice: number | null;
  effects: string[];
  flavours: string[];
  variants?: { label: string; price: number; stock: number }[];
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
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          SKU
          <input name="sku" maxLength={60} defaultValue={product?.sku ?? ""} className={inputClass} />
        </label>
        <label className="block">
          Brand
          <input name="brand" maxLength={60} defaultValue={product?.brand ?? ""} className={inputClass} />
        </label>
        <label className="block">
          Strain type
          <select name="strainType" defaultValue={product?.strainType ?? "NONE"} className={inputClass}>
            {Object.entries(strainTypes).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Unit (for example 3.5 g)
          <input name="unit" maxLength={30} defaultValue={product?.unit ?? ""} className={inputClass} />
        </label>
        <label className="block">
          Effects (separate with ;)
          <input name="effects" defaultValue={product?.effects.join("; ")} className={inputClass} />
        </label>
        <label className="block">
          Flavours (separate with ;)
          <input name="flavours" defaultValue={product?.flavours.join("; ")} className={inputClass} />
        </label>
      </div>
      <label className="block">
        Description
        <textarea name="description" rows={5} maxLength={3000} defaultValue={product?.description} className={inputClass} />
      </label>
      <label className="block">
        Sizes (optional): one per line as name | price | stock
        <textarea
          name="sizes"
          rows={5}
          placeholder={"1 oz | 270.00 | 10\n1/4 lb | 400.00 | 4"}
          defaultValue={sizesToText(product?.variants ?? [], store.currency)}
          className={inputClass}
        />
        <span className="mt-1 block text-sm text-muted-foreground">
          When sizes are set, the price and stock below are ignored: the shop shows the lowest size price and the total stock.
        </span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          Price ({store.currency})
          <input name="price" inputMode="decimal" defaultValue={product && priceToInput(product.price, store.currency)} className={inputClass} />
        </label>
        <label className="block">
          Sale price (optional)
          <input name="salePrice" inputMode="decimal" defaultValue={product?.salePrice != null ? priceToInput(product.salePrice, store.currency) : ""} className={inputClass} />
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
