import type { CSSProperties } from "react";

export function reveal(i: number): { "data-reveal": string; style: CSSProperties } {
  return { "data-reveal": "", style: { "--i": i } as CSSProperties };
}
