/** What a customer pays. A sale price only counts when it is below the normal price. */
export function currentPrice({ price, salePrice }: { price: number; salePrice?: number | null }) {
  return salePrice != null && salePrice < price ? salePrice : price;
}
