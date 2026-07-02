import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { buttonClasses } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { BentoGrid, BentoItem } from '@/components/BentoGrid';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Reveal } from '@/components/Reveal';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { DISCIPLINES, METHOD_STEPS } from '@/constants/services';
import { PRINCIPLES } from '@/constants/principles';
import { BRAND } from '@/constants/nav';
import homeHeroNeural from '@/assets/images/home-hero-neural.jpg';

/* ─────────────────────────────────────────────────────────────────────────── */
/* HERO                                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <SectionWrapper tone="base" as="section" aria-labelledby="hero-heading">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
        {/* Copy column */}
        <div className="flex flex-col gap-8 motion-safe:animate-fade-up">
          <div>
            <Chip variant="soft" tone="primary" dot>
              Applied AI Studio · Pune
            </Chip>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-display-xl text-on-surface"
          >
            From AI idea to{' '}
            <span className="text-primary">real-world impact.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-[48ch]">
            {BRAND.blurb} We handle the full journey — strategy, engineering,
            and production — so you can focus on the outcome, not the
            infrastructure.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className={buttonClasses('primary', 'lg')}
            >
              {BRAND.ctaLabel}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link
              to="/services"
              className={buttonClasses('secondary', 'lg')}
            >
              Explore services
              <Icon name="arrow-up-right" size={18} />
            </Link>
          </div>
        </div>

        {/* Visual column */}
        <div
          className="hidden lg:block motion-safe:animate-fade-in"
          style={{ animationDelay: '200ms' }}
          aria-hidden="true"
        >
          <BentoGrid>
            <BentoItem colSpan={2} rowSpan={2} tone="primary">
              <div className="flex flex-col justify-between h-full gap-6">
                <Icon name="spark" size={36} className="text-on-primary opacity-80" />
                <div>
                  <p className="font-display font-bold text-headline-md text-on-primary leading-snug">
                    Production AI,<br />not just prototypes.
                  </p>
                  <p className="mt-2 font-body text-body-md text-on-primary">
                    Every system we ship is built to monitor, scale, and evolve.
                  </p>
                </div>
              </div>
            </BentoItem>
            <BentoItem tone="surface">
              <Icon name="brain" size={28} className="text-primary mb-4" />
              <p className="font-display font-semibold text-body-lg text-on-surface">
                ML & GenAI
              </p>
            </BentoItem>
            <BentoItem tone="outline">
              <Icon name="chart" size={28} className="text-primary mb-4" />
              <p className="font-display font-semibold text-body-lg text-on-surface">
                Data & Analytics
              </p>
            </BentoItem>
            <BentoItem tone="surface">
              <Icon name="workflow" size={28} className="text-primary mb-4" />
              <p className="font-display font-semibold text-body-lg text-on-surface">
                Automation
              </p>
            </BentoItem>
          </BentoGrid>
        </div>

        {/* Mobile visual fallback */}
        <div className="lg:hidden" aria-hidden="true">
          <ImagePlaceholder
            src={homeHeroNeural}
            alt="Abstract neural-network illustration"
            icon="spark"
            aspect="16/7"
            mono
          />
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* WHAT WE BELIEVE                                                             */
/* ─────────────────────────────────────────────────────────────────────────── */
function BeliefsSection() {
  return (
    <SectionWrapper
      tone="low"
      as="section"
      aria-labelledby="beliefs-heading"
    >
      <div className="mb-12">
        <Reveal>
          <p className="font-body text-label-md uppercase tracking-wider text-primary mb-3">
            Our foundation
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="beliefs-heading"
            className="font-display text-headline-lg text-on-surface max-w-[30ch]"
          >
            What we believe
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 font-body text-body-lg text-on-surface-variant max-w-[56ch]">
            These aren't marketing commitments. They're the constraints we
            design by, every engagement, every sprint.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={p.num} delay={i * 80}>
            <Card as="article" padding="md" className="h-full flex flex-col gap-4">
              <span
                className="font-display font-bold text-display-lg text-primary/20 leading-none select-none"
                aria-hidden="true"
              >
                {p.num}
              </span>
              <h3 className="font-display font-semibold text-headline-md text-on-surface">
                {p.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {p.body}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* SERVICES PREVIEW                                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
function ServicesSection() {
  return (
    <SectionWrapper
      tone="base"
      as="section"
      aria-labelledby="services-heading"
    >
      <div className="mb-12">
        <Reveal>
          <p className="font-body text-label-md uppercase tracking-wider text-primary mb-3">
            Capabilities
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="services-heading"
            className="font-display text-headline-lg text-on-surface max-w-[30ch]"
          >
            What we do
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 font-body text-body-lg text-on-surface-variant max-w-[56ch]">
            Four disciplines. One integrated partner. We go deep on each so
            you don't need to assemble a dozen vendors.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {DISCIPLINES.map((d, i) => (
          <Reveal key={d.slug} delay={i * 80}>
            <Link
              to={d.to}
              className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
              aria-label={`Learn more about ${d.title}`}
            >
              <Card
                as="article"
                interactive
                padding="md"
                className="h-full flex flex-col gap-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container">
                    <img src={d.image} alt="" aria-hidden="true" className="img-black h-7 w-7 object-contain" />
                  </span>
                  <Icon
                    name="arrow-up-right"
                    size={20}
                    className="text-on-surface-variant opacity-50 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-display font-semibold text-headline-md text-on-surface">
                    {d.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {d.blurb}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`${d.title} capabilities`}>
                  {d.tags.map((tag) => (
                    <li key={tag}>
                      <Chip variant="outline" tone="neutral">
                        {tag}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={320}>
        <div className="mt-10 flex justify-center">
          <Link
            to="/services"
            className={buttonClasses('ghost', 'md')}
          >
            View all services
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* THE PAARAMBI METHOD                                                         */
/* ─────────────────────────────────────────────────────────────────────────── */
function MethodSection() {
  return (
    <SectionWrapper
      tone="contrast"
      as="section"
      aria-labelledby="method-heading"
    >
      <div className="mb-12">
        <Reveal>
          <p className="font-body text-label-md uppercase tracking-wider text-primary mb-3">
            How we work
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="method-heading"
            className="font-display text-headline-lg text-on-surface max-w-[30ch]"
          >
            The Paarambi method
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 font-body text-body-lg text-on-surface-variant max-w-[56ch]">
            Six stages, each starting with "I" — a deliberate arc from blank
            canvas to self-sustaining system. No hand-offs, no black boxes.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {METHOD_STEPS.map((step, i) => (
          <Reveal key={step.num} delay={i * 80}>
            <div className="flex gap-5">
              {/* Step indicator */}
              <div className="shrink-0 flex flex-col items-center gap-2 pt-1">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary font-display font-bold text-label-md"
                  aria-label={`Step ${step.num}`}
                >
                  {step.num}
                </span>
              </div>
              {/* Content */}
              <div className="flex flex-col gap-2 pb-2">
                <div className="flex items-center gap-2 text-primary">
                  <Icon name={step.icon} size={18} />
                  <h3 className="font-display font-semibold text-headline-md text-on-surface">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {step.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* FINAL CTA                                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */
function CtaSection() {
  return (
    <SectionWrapper
      tone="inverse"
      as="section"
      aria-labelledby="cta-heading"
    >
      <div className="flex flex-col items-center text-center gap-8 max-w-2xl mx-auto">
        <Reveal>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary mx-auto">
            <Icon name="rocket" size={28} />
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="cta-heading"
            className="font-display text-headline-lg text-on-inverse"
          >
            Ready to put AI to work?
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="font-body text-body-lg text-on-inverse-variant max-w-[44ch]">
            Tell us about your challenge. We'll respond with a straight answer
            on what AI can actually do for you — and how we'd approach it.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className={buttonClasses('primary', 'lg')}
            >
              {BRAND.ctaLabel}
              <Icon name="arrow-right" size={18} />
            </Link>
            <Link
              to="/services"
              className={buttonClasses(
                'secondary',
                'lg',
                'border-on-inverse-variant text-on-inverse hover:border-on-inverse hover:text-on-inverse',
              )}
            >
              Explore our work
            </Link>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* PAGE                                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Seo
        title="Applied AI Studio"
        path="/"
        description="Paarambi AI is an applied-AI studio in Pune, India — a turnkey technology partner that turns AI from idea to impact. Generative AI, machine learning, data engineering, and intelligent automation for businesses worldwide."
      />
      <HeroSection />
      <BeliefsSection />
      <ServicesSection />
      <MethodSection />
      <CtaSection />
    </>
  );
}
