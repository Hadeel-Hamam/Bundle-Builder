import { createContext, useContext, type Dispatch } from "react";
import type { BundleAction, BundleState } from "./bundleState";

interface BundleContextValue {
  state: BundleState;
  dispatch: Dispatch<BundleAction>;
  save: () => void;
}

export const BundleContext = createContext<BundleContextValue | null>(null);

export function useBundle() {
  const ctx = useContext(BundleContext);
  if (!ctx) throw new Error("useBundle must be used inside BundleProvider");
  return ctx;
}
