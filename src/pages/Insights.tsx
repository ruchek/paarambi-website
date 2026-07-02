import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { Chip } from '@/components/Chip';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Checkbox } from '@/components/Checkbox';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { SectionWrapper } from '@/components/SectionWrapper';
import type { IconName } from '@/components/Icon';
import imgRag from '@/assets/images/thinking-rag-systems.jpg';
import imgHidden from '@/assets/images/thinking-hidden-cost.jpg';
import imgWorkload from '@/assets/images/thinking-workload-identity.jpg';
import imgEvent from '@/assets/images/thinking-event-sourcing.jpg';
import imgProfiling from '@/assets/images/thinking-profiling.jpg';
import imgEmbedding from '@/assets/images/thinking-embedding-models.jpg';

/* ─── Article data ─────────────────────────────────────────────────────────── */

interface ArticleEntry {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  icon: IconName;
  image: string;
}

// PLACEHOLDER entries — replace with real content once the CMS is wired up.
const ARTICLES: ArticleEntry[] = [
  {
    id: 'a1',
    category: 'LLM Engineering',
    title: 'Why Context Window Size Is the Wrong Metric to Optimise For',
    excerpt:
      'Teams chasing bigger context windows often overlook retrieval latency and token cost. Here is how we think about the real trade-offs when scoping a RAG-based product.',
    icon: 'brain',
    image: imgRag,
  },
  {
    id: 'a2',
    category: 'Data Engineering',
    title: 'Building Incremental Pipelines Without a Lakehouse',
    excerpt:
      'Not every company needs a full data lakehouse on day one. We walk through a pragmatic incremental-ingestion pattern that scales surprisingly well on commodity Postgres.',
    icon: 'database',
    image: imgHidden,
  },
  {
    id: 'a3',
    category: 'Automation',
    title: 'Document Intelligence at the Edge of Enterprise IT',
    excerpt:
      "Deploying an OCR-plus-LLM document workflow inside a client's on-premise environment taught us more about enterprise constraints than six months of lab work ever could.",
    icon: 'workflow',
    image: imgWorkload,
  },
  {
    id: 'a4',
    category: 'Machine Learning',
    title: 'Calibration Over Accuracy: Lessons from a High-Stakes Classification Task',
    excerpt:
      'A well-calibrated 87 % model beat an overconfident 91 % model in production. We dig into why calibration metrics deserve a permanent seat in your evaluation harness.',
    icon: 'chart',
    image: imgEvent,
  },
  {
    id: 'a5',
    category: 'Infrastructure',
    title: 'GPU Memory Pressure Is a Product Problem, Not Just an Ops Problem',
    excerpt:
      'When inference costs blow up, the fix rarely lives in the Kubernetes manifest. We trace how product scope decisions upstream determine your GPU footprint downstream.',
    icon: 'cpu',
    image: imgProfiling,
  },
  {
    id: 'a6',
    category: 'AI Strategy',
    title: 'Starting Small: The Case for a Scoped Pilot Over a Platform Play',
    excerpt:
      "Every engagement where we've pushed a client toward a narrow, well-defined pilot first has compounded faster than the ones that began with a platform RFP. Here's the pattern.",
    icon: 'spark',
    image: imgEmbedding,
  },
];

/* ─── Newsletter form ──────────────────────────────────────────────────────── */

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [consentError, setConsentError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    let valid = true;
    const trimmed = email.trim();

    if (!trimmed) {
      setEmailError('Please enter your work email address.');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!consent) {
      setConsentError('Please confirm you agree before subscribing.');
      valid = false;
    } else {
      setConsentError('');
    }

    return valid;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    // DEMO — no backend integration. Replace with real endpoint when ready.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4 text-center"
      >
        <p className="font-display text-headline-md font-bold text-on-surface">You're on the list.</p>
        <p className="font-body text-body-lg text-on-surface-variant">
          We'll send practical pieces straight to your inbox — no noise, no cadence quotas.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6" aria-label="Newsletter sign-up">
      <Input
        label="Work Email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (emailError) setEmailError('');
        }}
        error={emailError || undefined}
        containerClassName="w-full"
      />

      <Checkbox
        label={
          <>
            I agree to receive occasional articles from Paarambi AI. Read our{' '}
            <Link
              to="/privacy"
              className="text-primary underline underline-offset-2 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-1"
            >
              Privacy Policy
            </Link>
            .
          </>
        }
        checked={consent}
        onChange={(e) => {
          setConsent(e.target.checked);
          if (consentError) setConsentError('');
        }}
        error={consentError || undefined}
      />

      <div>
        <Button type="submit" variant="primary" size="md">
          Subscribe
        </Button>
      </div>
    </form>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────────── */

export default function Insights() {
  return (
    <>
      <Seo
        title="Insights"
        path="/insights"
        description="Practical notes on applied AI engineering from the Paarambi AI team — covering LLMs, data pipelines, machine learning, and intelligent automation."
      />

      {/* ── 1. Header band ── */}
      <SectionWrapper tone="base" as="section" aria-labelledby="insights-heading">
        <div className="flex flex-col gap-6 max-w-2xl">
          <Chip variant="soft" tone="primary" dot>
            Insights
          </Chip>

          <h1
            id="insights-heading"
            className="font-display text-display-lg text-on-surface leading-tight"
          >
            Notes from the field.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant">
            The Paarambi AI team writes about what we actually encounter while building applied AI
            products — the engineering decisions, the production surprises, and the strategic
            patterns that hold up across clients and industries.
          </p>
        </div>
      </SectionWrapper>

      {/* ── 2. Article grid ── */}
      <SectionWrapper tone="low" as="section" aria-label="Articles">
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter list-none"
          role="list"
        >
          {ARTICLES.map((article) => (
            <li key={article.id}>
              <Card
                as="article"
                interactive
                padding="sm"
                className="h-full flex flex-col gap-5"
                aria-label={article.title}
              >
                {/* Thumbnail */}
                <ImagePlaceholder
                  src={article.image}
                  alt={`Illustration for: ${article.title}`}
                  aspect="16/9"
                  icon={article.icon}
                  mono
                />

                {/* Category */}
                <Chip variant="soft" tone="neutral">
                  {article.category}
                </Chip>

                {/* Title */}
                <h3 className="font-display text-headline-md font-bold text-on-surface leading-snug">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {article.excerpt}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </SectionWrapper>

      {/* ── 3. Newsletter band ── */}
      <SectionWrapper tone="base" as="section" className="border-t border-outline-variant" aria-labelledby="newsletter-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Copy */}
          <div className="flex flex-col gap-4">
            <h2
              id="newsletter-heading"
              className="font-display text-headline-lg font-bold text-on-surface leading-tight"
            >
              Subscribe
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              A short, infrequent newsletter — one article at a time, written for practitioners.
              No vendor announcements, no trend listicles.
            </p>
          </div>

          {/* Form */}
          <div>
            <NewsletterForm />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
