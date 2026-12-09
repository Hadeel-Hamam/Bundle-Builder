
import bundle from "../data/bundle.json";
import type { BundleData } from "../types";

export interface BundleState {
  quantities: Record<string, number>;
  selectedVariant: Record<string, string>;
  openStep: number;
}

export type BundleAction =
  | { type: "SET_QTY"; key: string; qty: number }
  | { type: "SELECT_VARIANT"; productId: string; variantId: string }
  | { type: "OPEN_STEP"; index: number }
  | { type: "LOAD"; state: BundleState };

export const makeKey = (productId: string, variantId?: string) =>
  productId + ":" + (variantId ?? "default");

const data = bundle as BundleData;

function seedQuantities(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const step of data.steps) {
    for (const product of step.products) {
      if (product.defaultQty) {
        const variantId = product.variants?.[0]?.id;
        out[makeKey(product.id, variantId)] = product.defaultQty;
      }
    }
  }
  return out;
}

export const initialState: BundleState = {
  quantities: seedQuantities(),
  selectedVariant: {},
  openStep: 0,
};

export function bundleReducer(
  state: BundleState,
  action: BundleAction,
): BundleState {
  switch (action.type) {
    case "SET_QTY":
      {
        const quantities = {
          ...state.quantities,
          [action.key]: Math.max(0, action.qty),
        };
        const hasSelectedProduct = data.steps.some((step) =>
          step.products.some(
            (product) =>
              !product.required &&
              (product.variants
                ? product.variants.some(
                    (variant) =>
                      (quantities[makeKey(product.id, variant.id)] ?? 0) > 0,
                  )
                : (quantities[makeKey(product.id)] ?? 0) > 0),
          ),
        );

        for (const step of data.steps) {
          for (const product of step.products) {
            if (!product.required) continue;
            const key = makeKey(product.id, product.variants?.[0]?.id);
            quantities[key] = hasSelectedProduct ? 1 : 0;
          }
        }

        return { ...state, quantities };
      }
    case "SELECT_VARIANT":
      return {
        ...state,
        selectedVariant: {
          ...state.selectedVariant,
          [action.productId]: action.variantId,
        },
      };
    case "OPEN_STEP":
      return { ...state, openStep: action.index };
    case "LOAD":
      return action.state;
    default:
      return state;
  }
}
