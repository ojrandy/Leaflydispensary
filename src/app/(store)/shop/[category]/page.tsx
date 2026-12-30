import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ShopListing } from "@/components/store/shop-listing";
import { store } from "@/config/store";
import { parseShopParams, shopHref } from "@/lib/catalog";
import { getCategory } from "@/server/catalog";

export async function generateMetadata({ params, searchParams }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const category = await getCategory((await params).category);
  if (!category) return {};
  const filtered = Object.keys(await searchParams).length > 0;
  return {
    title: category.name,
    description: `Order ${category.name.toLowerCase()} online from ${store.name}.`,
    alternates: { canonical: shopHref({ category: category.slug }) },
    ...(filtered && { robots: { index: false } }),
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/shop/[category]">) {
  const category = await getCategory((await params).category);
  if (!category) notFound();

  const query = await searchParams;
  const shopParams = { ...parseShopParams(query), category: category.slug };
  if ("category" in query || Object.values(query).includes("")) redirect(shopHref(shopParams));

  return <ShopListing params={shopParams} title={category.name} />;
}
