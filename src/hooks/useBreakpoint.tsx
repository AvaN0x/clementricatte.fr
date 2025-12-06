"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

// Tailwind CSS Default Breakpoints
const tailwindBreakpoints = {
  sm: "40rem",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
  "2xl": "96rem",
};

export function useBreakpoint(breakpointKey: keyof typeof tailwindBreakpoints) {
  return useMediaQuery(`(min-width: ${tailwindBreakpoints[breakpointKey]})`);
}
