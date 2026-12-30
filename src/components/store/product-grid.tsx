import Link from "next/link";
import { ProductPhoto } from "@/components/store/product-photo";
import { formatMoney } from "@/lib/money";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  images: { path: string; alt: string }[];
};

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <Link
            href={`/product/${product.slug}`}
            className="block h-full rounded-xl border bg-card p-3 transition-shadow hover:shadow-md"
          >
            <ProductPhoto image={product.images[0]} />
            <h3 className="mt-3 font-medium">{product.name}</h3>
            <p className="mt-1 font-semibold text-primary">{formatMoney(product.price)}</p>
            {product.stock <= 0 && <p className="text-sm text-destructive">Out of stock</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
