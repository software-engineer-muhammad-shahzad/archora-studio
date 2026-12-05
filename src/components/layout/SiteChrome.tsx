import type { ReactNode } from "react";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { PageTransitionProvider } from "@/components/animations/PageTransition";
import { PreloaderProvider } from "@/components/animations/Preloader";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Public-site shell: smooth scroll, intro loader, page transitions, cursor, header, footer. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <PreloaderProvider>
        <PageTransitionProvider>
          <a href="#main" className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-fg px-5 py-3 text-sm text-bg focus:translate-y-0">Skip to content</a>
          <ScrollProgress />
          <Header />
          <main id="main" className="min-h-svh">{children}</main>
          <Footer />
          <CustomCursor />
        </PageTransitionProvider>
      </PreloaderProvider>
    </SmoothScroll>
  );
}
