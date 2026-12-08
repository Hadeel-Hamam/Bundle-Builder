import bundle from "../data/bundle.json";
import type { BundleData, Product, Step, Variant } from "../types";
import { makeKey, type BundleState } from "./bundleState";

export const data = bundle as BundleData;

export function getVariantId(state: BundleState, product: Product) {
  if (!product.variants) return undefined;
  return state.selectedVariant[product.id] ?? product.variants[0].id;
}

export function getQty(
  state: BundleState,
  productId: string,
  variantId?: string,
) {
  return state.quantities[makeKey(productId, variantId)] ?? 0;
}

export function countSelected(state: BundleState, step: Step) {
  return step.products.filter((p) =>
    p.variants
      ? p.variants.some((v) => getQty(state, p.id, v.id) > 0)
      : getQty(state, p.id) > 0,
  ).length;
}

export interface ReviewLine {
  key: string;
  product: Product;
  variant?: Variant;
  qty: number;
}

export function getReviewLines(state: BundleState): ReviewLine[] {
  const lines: ReviewLine[] = [];
  for (const step of data.steps) {
    for (const product of step.products) {
      const options = product.variants ?? [undefined];
      for (const variant of options) {
        const qty = getQty(state, product.id, variant?.id);
        if (qty > 0) {
          lines.push({
            key: makeKey(product.id, variant?.id),
            product,
            variant,
            qty,
          });
        }
      }
    }
  }
  return lines;
}

export function getTotals(lines: ReviewLine[]) {
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const before = lines.reduce(
    (sum, l) => sum + (l.product.comparePrice ?? l.product.price) * l.qty,
    0,
  );
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    total: round(total),
    before: round(before),
    savings: round(before - total),
  };
}

export const formatPrice = (n: number) => "$" + n.toFixed(2);
