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

export const initialState: BundleState = {
  quantities: {
    "cam-v4:white": 1,
    "cam-pan-v3:white": 2,
  },
  selectedVariant: {},
  openStep: 0,
};

export function bundleReducer(
  state: BundleState,
  action: BundleAction,
): BundleState {
  switch (action.type) {
    case "SET_QTY":
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.key]: Math.max(0, action.qty),
        },
      };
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
