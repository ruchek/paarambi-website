import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { Card } from '@/components/Card';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Reveal } from '@/components/Reveal';
import { buttonClasses } from '@/components/Button';
import { DISCIPLINES, METHOD_STEPS } from '@/constants/services';

/* ─── Why Paarambi value props ─────────────────────────────────────────── */
const VALUE_PROPS = [
  {
    icon: 'users' as const,
    heading: 'Senior, hands-on team',
    body: 'No juniors-on-billables. Every engagement is led and delivered by the people who designed it.',
  },
  {
    icon: 'rocket' as const,
    heading: 'Production-first mindset',
    body: 'We build for the real world — not demos. Scalable, observable, maintainable systems that last.',
  },
  {
    icon: 'shield-check' as const,
    heading: 'Responsible AI, by default',
    body: 'Privacy, fairness, and explainability are constraints we design in from day one — not checkboxes at the end.',
  },
] as const;

/* ═══════════════════════════════════════════════════════════════════════ */

export default function Services() {
  return (
    <>
      {/* ── SEO ── */}
      <Seo
        title="Services"
        path="/services"
        description="Generative AI, machine learning, data engineering, and intelligent automation — Paarambi AI delivers applied AI end to end, from strategy to production."
        keywords={[
          'AI services',
          'generative AI consulting',
          'LLM development India',
          'machine learning services Pune',
          'data analytics',
          'intelligent automation',
          'AI studio',
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════
          1. HERO (compact)
      ══════════════════════════════════════════════════════════════════ */}
      <SectionWrapper tone="base" as="section" aria-labelledby="services-heading">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Chip dot variant="soft" tone="primary" className="mb-6">
              Our Services
            </Chip>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="services-heading"
              className="font-display text-display-lg text-on-surface mb-6"
            >
              AI that{' '}
              <span className="text-primary">earns its place</span>{' '}
              in your business.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              We combine deep engineering craft with genuine domain curiosity to build AI
              systems that create lasting value — not just impressive slide decks.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className={buttonClasses('primary', 'lg')}
              >
                Work with us
                <Icon name="arrow-right" size={18} aria-hidden />
              </Link>
              <Link
                to="/insights"
                className={buttonClasses('ghost', 'lg')}
              >
                See our thinking
                <Icon name="arrow-up-right" size={18} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════════════════════════════════
          2. DISCIPLINES — "What we do"
      ══════════════════════════════════════════════════════════════════ */}
      <SectionWrapper tone="low" as="section" aria-labelledby="disciplines-heading">
        <Reveal>
          <div className="mb-12 text-center">
            <h2
              id="disciplines-heading"
              className="font-display text-headline-lg text-on-surface mb-3"
            >
              What we do
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
              Four integrated practice areas — each sharp on its own, stronger together.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {DISCIPLINES.map((d, i) => (
            <Reveal key={d.slug} delay={i * 80}>
              <Card
                as="article"
                id={d.slug}
                interactive
                padding="lg"
                className="flex flex-col h-full"
              >
                {/* Icon badge */}
                <div
                  className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-surface-container"
                  aria-hidden
                >
                  <img src={d.image} alt="" className="img-black h-7 w-7 object-contain" />
                </div>

                {/* Title + blurb */}
                <h3 className="font-display text-headline-md text-on-surface mb-3">
                  {d.title}
                </h3>
                <p className="text-body-md text-on-surface-variant mb-6 flex-1">
                  {d.blurb}
                </p>

                {/* Tags */}
                <ul
                  className="flex flex-wrap gap-x-5 gap-y-1 mb-8"
                  aria-label={`${d.title} specialisations`}
                >
                  {d.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-display font-semibold text-label-sm uppercase tracking-wider text-on-surface-variant"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Learn more link */}
                <Link
                  to={d.to}
                  className="inline-flex items-center gap-2 font-display font-semibold text-body-md text-primary hover:text-primary-hover transition-colors duration-200 group self-start focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
                  aria-label={`Learn more about ${d.title}`}
                >
                  Learn more
                  <Icon
                    name="arrow-up-right"
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════════════════════════════════
          3. HOW WE WORK — "The Paarambi method"
      ══════════════════════════════════════════════════════════════════ */}
      <SectionWrapper tone="base" as="section" aria-labelledby="method-heading">
        <Reveal>
          <div className="mb-12 text-center">
            <h2
              id="method-heading"
              className="font-display text-headline-lg text-on-surface mb-3"
            >
              The Paarambi method
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
              Six phases. One through-line: outcomes that stick.
            </p>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter list-none">
          {METHOD_STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 70} as="li">
              <div className="flex flex-col h-full">
                {/* Step number + icon row */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="font-display font-semibold text-label-md text-primary/60 tabular-nums"
                    aria-hidden
                  >
                    {step.num}
                  </span>
                  <div
                    className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center"
                    aria-hidden
                  >
                    <Icon name={step.icon} size={18} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-headline-md text-on-surface mb-2">
                  {step.title}
                </h3>

                {/* Body */}
                <p className="text-body-md text-on-surface-variant">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </SectionWrapper>

      {/* ══════════════════════════════════════════════════════════════════
          4. WHY PAARAMBI — value props (tone "contrast")
      ══════════════════════════════════════════════════════════════════ */}
      <SectionWrapper tone="contrast" as="section" aria-labelledby="why-heading">
        <Reveal>
          <div className="mb-12 text-center">
            <h2
              id="why-heading"
              className="font-display text-headline-lg text-on-surface mb-3"
            >
              Why Paarambi
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
              What makes working with us feel different.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {VALUE_PROPS.map((vp, i) => (
            <Reveal key={vp.heading} delay={i * 80}>
              <Card as="div" padding="md" className="flex flex-col h-full">
                {/* Icon */}
                <div
                  className="mb-4 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-primary-container text-primary"
                  aria-hidden
                >
                  <Icon name={vp.icon} size={22} />
                </div>

                <h3 className="font-display font-semibold text-headline-md text-on-surface mb-2">
                  {vp.heading}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {vp.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════════════════════════════════
          5. FINAL CTA (tone "inverse")
      ══════════════════════════════════════════════════════════════════ */}
      <SectionWrapper tone="inverse" as="section" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2
              id="cta-heading"
              className="font-display text-headline-lg text-on-inverse mb-4"
            >
              Ready to build something that matters?
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-body-lg text-on-inverse-variant mb-8">
              Tell us what you're working on. We'll tell you honestly whether AI can
              help — and exactly how we'd approach it.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <Link
              to="/contact"
              className={buttonClasses('primary', 'lg')}
            >
              Start a conversation
              <Icon name="arrow-right" size={18} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}
