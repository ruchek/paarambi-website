import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { buttonClasses } from '@/components/Button';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex path="/404" />
      <section className="container-app flex flex-col items-start gap-8 py-section">
        <span className="font-display text-label-md font-semibold uppercase tracking-wider text-primary">
          Error 404
        </span>
        <h1 className="font-display text-display-xl">This page wandered off.</h1>
        <p className="max-w-xl text-body-lg text-on-surface-variant">
          The page you requested could not be found. Let&apos;s get you back on track.
        </p>
        <Link to="/" className={buttonClasses('primary', 'lg')}>
          Back to home
        </Link>
      </section>
    </>
  );
}
