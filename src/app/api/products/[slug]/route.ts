import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry-catalog";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  return product ? NextResponse.json(product) : NextResponse.json({ error: "Product not found" }, { status: 404 });
}
