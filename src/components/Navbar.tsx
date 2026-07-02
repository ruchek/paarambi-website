import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Drawer } from 'vaul';
import { PRIMARY_NAV, BRAND } from '@/constants/nav';
import { buttonClasses } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { cn } from '@/utils/cn';
import mark from '@/assets/brand/paarambi-mark.png';

/** Sticky top navigation. Gains a shadow after scroll. Mobile uses a vaul drawer. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-nav w-full border-b bg-surface/90 backdrop-blur-md transition-shadow duration-200',
        scrolled ? 'border-outline-variant shadow-e1' : 'border-transparent',
      )}
    >
      <nav aria-label="Primary" className="container-app flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-on-surface" aria-label={`${BRAND.name} home`}>
          <img src={mark} alt="" aria-hidden="true" className="h-9 w-9 object-contain" />
          <span className="font-display text-headline-md font-bold tracking-tight">
            Paarambi <span className="text-primary">AI</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {PRIMARY_NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'font-display text-body-md font-semibold transition-colors hover:text-primary',
                    isActive ? 'text-primary' : 'text-on-surface',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link to="/contact" className={cn(buttonClasses('primary', 'md'), 'hidden sm:inline-flex')}>
            {BRAND.ctaLabel}
          </Link>

          <Drawer.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Drawer.Trigger asChild>
              <button type="button" className="text-on-surface md:hidden" aria-label="Open menu">
                <Icon name="menu" />
              </button>
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 z-drawer bg-on-surface/40 backdrop-blur-sm" />
              <Drawer.Content
                className={cn(
                  'fixed inset-x-0 bottom-0 z-drawer md:hidden',
                  'flex flex-col rounded-t-xl border-t border-outline-variant bg-surface',
                  'pb-[max(env(safe-area-inset-bottom),1rem)] outline-none',
                )}
              >
                <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-outline" aria-hidden="true" />
                <Drawer.Title className="px-margin-mobile pt-4 font-display text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Menu
                </Drawer.Title>
                <Drawer.Description className="sr-only">Primary navigation for {BRAND.name}</Drawer.Description>
                <ul className="flex flex-col gap-1 px-margin-mobile py-4">
                  {PRIMARY_NAV.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          cn(
                            'block rounded-lg px-3 py-3 font-display text-body-lg font-semibold transition-colors hover:bg-surface-container',
                            isActive ? 'text-primary' : 'text-on-surface',
                          )
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                  <li className="pt-3">
                    <Link to="/contact" className={cn(buttonClasses('primary', 'lg'), 'w-full')}>
                      {BRAND.ctaLabel}
                    </Link>
                  </li>
                </ul>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </nav>
    </header>
  );
}
