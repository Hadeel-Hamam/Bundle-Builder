import { useReducer, type ReactNode } from "react";
import { bundleReducer, initialState } from "./bundleState";
import { loadState, saveState } from "./storage";
import { BundleContext } from "./bundleContext";

export function BundleProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    bundleReducer,
    initialState,
    (initial) => loadState() ?? initial,
  );

  const save = () => saveState(state);

  return (
    <BundleContext.Provider value={{ state, dispatch, save }}>
      {children}
    </BundleContext.Provider>
  );
}
