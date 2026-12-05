import { Footer } from "@/components/footer/footer";
import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar/navbar";

/**
 * The navbar and footer around every page. The full-screen 404 page sits
 * outside this layout, and src/proxy.ts sends unknown blog posts to it.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
      <Marquee />
      <Footer />
    </>
  );
}
