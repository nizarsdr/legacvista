import type { ReactNode } from "react";

/** Standard page header: a small label, the page title and a short introduction. */
export function PageHeader({ label, title, intro, children }: { label?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="frame pt-14 md:pt-24">
      {label && <p className="label text-muted">{label}</p>}
      <h1 className="display mt-4 max-w-[20ch] text-display-l">{title}</h1>
      {intro && <p className="mt-6 max-w-[56ch] text-lead text-muted">{intro}</p>}
      {children}
    </header>
  );
}
