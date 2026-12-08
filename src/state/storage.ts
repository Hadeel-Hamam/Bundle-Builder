import type { BundleState } from "./bundleState";

const KEY = "bundle-builder-system";

export function saveState(state: BundleState): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function loadState(): BundleState | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BundleState) : null;
  } catch {
    return null;
  }
}
