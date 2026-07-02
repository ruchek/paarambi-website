import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';

const STORAGE_KEY = 'paarambi-data-notice-ack-v1';

/**
 * Data & cookies notice. This site uses NO advertising or analytics/tracking
 * cookies — only strictly necessary local storage for the site to function and
 * to remember this acknowledgement. Honest notice with an acknowledge action.
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== 'true') setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function acknowledge() {
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      /* storage unavailable — dismiss for this session only */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Data and cookies notice"
      className="fixed inset-x-0 bottom-0 z-toast border-t border-outline-variant bg-surface/95 shadow-e2 backdrop-blur-md"
    >
      <div className="container-app flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-body-md text-on-surface-variant">
          We use only strictly necessary storage to make this site work and to remember this notice.
          We do not use advertising or analytics tracking cookies, and we never sell your data. See our{' '}
          <Link to="/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="shrink-0">
          <Button variant="primary" size="md" onClick={acknowledge}>
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
}
