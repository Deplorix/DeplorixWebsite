import { type ReactNode } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Preserves native GPU-composited 60/120fps scrolling without main-thread wheel hijacking.
 */
const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => {
  return <>{children}</>;
};

export default SmoothScrollProvider;
