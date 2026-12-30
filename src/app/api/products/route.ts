import { NextResponse, type NextRequest } from "next/server";
import { getProducts, parseQuery } from "@/lib/registry-catalog";

export async function GET(request: NextRequest) {
  return NextResponse.json(await getProducts(parseQuery(Object.fromEntries(request.nextUrl.searchParams))));
}
