import type { ReactNode } from "react";

// A button. The primary one is drawn in the brand color (styles.css).
export function Button({ children, quiet = false, wide = false }: { children: ReactNode; quiet?: boolean; wide?: boolean }) {
  const look = quiet ? "border border-zinc-300 bg-white text-zinc-800" : "bg-brand text-white";
  return <button className={`rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm ${look} ${wide ? "w-full" : ""}`}>{children}</button>;
}
