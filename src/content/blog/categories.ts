import type { BlogCategory } from "./types";

export const CATEGORIES = {
  investing: { label: "Investing", icon: "investing" },
  credit: { label: "Credit", icon: "credit" },
  transfers: { label: "Transfers", icon: "international" },
  bills: { label: "Bills", icon: "bills" },
  tax: { label: "Tax", icon: "tax" },
  saving: { label: "Saving", icon: "investing" },
} as const satisfies Record<string, BlogCategory>;
