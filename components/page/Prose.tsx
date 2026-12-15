import type { Block } from "@/content/pages/blocks";

/** Renders long-form blocks with the house text styles (.prose in globals.css). */
export function Prose({ blocks, className = "" }: { blocks: Block[]; className?: string }) {
  return (
    <div className={`prose ${className}`}>
      {blocks.map((b, i) => {
        if ("h2" in b) return <h2 key={i}>{b.h2}</h2>;
        if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
        if ("ul" in b) return <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>;
        if ("ol" in b) return <ol key={i}>{b.ol.map((li) => <li key={li}>{li}</li>)}</ol>;
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}
