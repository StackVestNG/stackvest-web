import type { BlogCategory } from "./types";

export const CATEGORIES = {
  investing: { label: "Investing", icon: "investing" },
  credit: { label: "Credit", icon: "credit" },
  transfers: { label: "Transfers", icon: "international" },
} as const satisfies Record<string, BlogCategory>;
