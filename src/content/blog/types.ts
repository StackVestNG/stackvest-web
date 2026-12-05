import type { ReactNode } from "react";
import type { NavIconName } from "@/config/site-navigation";

export interface BlogCategory {
  readonly label: string;
  /** Shown on posts that have no photo. */
  readonly icon: NavIconName;
}

/** What the blog list needs. It has no body, so it can go to the browser. */
export interface BlogPostSummary {
  /** The post's address, /blog/<slug>. Avoid changing it once published. */
  readonly slug: string;
  readonly title: string;
  /** One or two sentences, for the card and search results. */
  readonly description: string;
  readonly category: BlogCategory;
  /** YYYY-MM-DD */
  readonly publishedOn: string;
  readonly readingMinutes: number;
  /** A photo in /public. Posts without one get a branded cover. */
  readonly image?: { readonly src: string; readonly alt: string };
}

export interface BlogSection {
  /** Used in links to this section, so avoid changing it once published. */
  readonly id: string;
  readonly title: string;
  readonly content: ReactNode;
}

export interface BlogPost extends BlogPostSummary {
  /** The opening paragraphs, before the first section. */
  readonly intro: ReactNode;
  readonly sections: readonly BlogSection[];
}
