import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShopListing } from "@/components/store/shop-listing";
import { parseShopParams, shopHref } from "@/lib/catalog";

export async function generateMetadata({ searchParams }: PageProps<"/shop">): Promise<Metadata> {
  const filtered = Object.keys(await searchParams).length > 0;
  return {
    title: "Shop",
    alternates: { canonical: "/shop" },
    ...(filtered && { robots: { index: false } }),
  };
}

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  const query = await searchParams;
  const params = parseShopParams(query);
  // Tidies the address a filter form produces, and moves old ?category= links.
  if ("category" in query || Object.values(query).includes("")) redirect(shopHref(params));

  return <ShopListing params={params} title="Shop" />;
}
