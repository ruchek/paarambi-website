import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/Toaster';
import { ConsentBanner } from '@/components/ConsentBanner';

/**
 * On navigation: scroll to the hashed section once it mounts (lazy pages render
 * after a tick, so we poll briefly); otherwise scroll to top. Navbar offset is
 * handled by `scroll-mt-*` on target sections.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let cancelled = false;
      let attempts = 0;
      const tryScroll = () => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
        else if (attempts++ < 50) window.setTimeout(tryScroll, 50);
      };
      tryScroll();
      return () => {
        cancelled = true;
      };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

/** App shell: skip link, sticky Navbar, routed content, Footer, toaster, notice. */
export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only rounded-full bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-skiplink"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="container-app py-section" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Toaster />
      <ConsentBanner />
    </div>
  );
}
