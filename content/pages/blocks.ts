import type { Locale } from "@/lib/i18n";

/** Long-form text as a small set of blocks, one array per locale. */
export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] };

export type LocalizedBlocks = Record<Locale, Block[]> & { ar?: Block[] };
