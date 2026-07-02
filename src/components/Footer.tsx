import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, BRAND } from '@/constants/nav';
import { Icon } from '@/components/Icon';

/** Site footer — a dark inverse band with brand blurb, link columns, and copyright. */
export function Footer() {
  return (
    <footer className="mt-auto bg-inverse-surface text-on-inverse">
      <div className="container-app grid grid-cols-1 gap-gutter py-16 md:grid-cols-4">
        <div>
          <span className="mb-5 block font-display text-headline-md font-bold">
            Paarambi <span className="text-primary">AI</span>
          </span>
          <p className="max-w-xs text-body-md text-on-inverse-variant">{BRAND.blurb}</p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-3">
            <h2 className="mb-2 font-display text-label-md font-semibold uppercase tracking-wider text-on-inverse">
              {col.heading}
            </h2>
            {col.links.map((link, i) => (
              <Link
                key={`${link.label}-${i}`}
                to={link.to}
                className="text-body-md text-on-inverse-variant transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-start justify-between gap-4 py-7 text-label-sm text-on-inverse-variant sm:flex-row sm:items-center">
          <p>{BRAND.copyright}</p>
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer noopener">
              <Icon name="linkedin" size={20} className="transition-colors hover:text-primary" />
            </a>
            <Link to="/contact" aria-label="Contact">
              <Icon name="mail" size={20} className="transition-colors hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
