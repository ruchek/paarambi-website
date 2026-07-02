import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { MetricGroup } from '@/components/MetricStat';
import { buttonClasses } from '@/components/Button';
import { PRINCIPLES } from '@/constants/principles';
import { METHOD_STEPS } from '@/constants/services';
import storyImg from '@/assets/images/team-collaboration.jpg';

// ─── Qualitative cards shown in the "By the numbers" section ─────────────────
// These are factual attributes, not audited metrics or numerical claims.
const STUDIO_ATTRIBUTES = [
  { value: 'Pune', label: 'Headquarters, Maharashtra, India' },
  { value: 'Senior', label: 'Every engagement is senior-led' },
  { value: 'End-to-end', label: 'Idea → production, not just PoC' },
  { value: 'Responsible', label: 'Privacy & oversight built in by design' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        path="/about"
        description="Paarambi AI is an applied-AI studio in Pune, India. We turn AI from idea to impact — with senior, hands-on teams and a responsible-by-design approach."
        keywords={[
          'about Paarambi AI',
          'AI studio Pune',
          'applied AI team India',
          'senior AI engineers',
          'responsible AI',
        ]}
      />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <SectionWrapper tone="base" aria-labelledby="about-hero-heading">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <Chip dot tone="primary" variant="soft">
            Our Story
          </Chip>

          <h1
            id="about-hero-heading"
            className="font-display font-bold text-display-lg text-on-surface"
          >
            AI, built like craft.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            Paarambi AI is an applied-AI studio based in Pune, India. Our mission is simple: turn
            AI from idea to impact — with senior, hands-on teams who stay with you from first
            conversation to production, and a responsible-by-design approach that makes sure the
            systems we ship earn lasting trust.
          </p>
        </div>
      </SectionWrapper>

      {/* ── 2. STORY / MISSION ───────────────────────────────────────────────── */}
      <SectionWrapper tone="low" aria-labelledby="about-story-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
          {/* Prose column */}
          <div className="flex flex-col gap-6">
            <h2
              id="about-story-heading"
              className="font-display font-semibold text-headline-lg text-on-surface"
            >
              Where Paarambi AI comes from
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant">
              Paarambi AI is the applied-AI practice of Paarambi — a Pune-based technology studio
              with deep roots in crafted, production-grade software. We were born from a conviction
              that the AI industry has too many demos and too few systems that actually run. We
              started Paarambi AI to fix that ratio: senior engineers and practitioners who care as
              much about reliability, cost, and human experience as they do about model accuracy.
            </p>

            <p className="font-body text-body-lg text-on-surface-variant">
              We work directly with founders, product leaders, and engineering teams — not through
              layers of account management. That closeness matters. It means we catch the mismatch
              between what a model can do and what a real workflow needs, early enough to course-correct
              before it becomes expensive. It means we design for the person who actually has to use the
              system, not just the stakeholder who commissioned it.
            </p>

            <p className="font-body text-body-lg text-on-surface-variant">
              Pune gives us an unusual combination: access to exceptional engineering talent, proximity
              to a vibrant startup ecosystem, and a culture that values depth over flash. We bring that
              combination to every engagement — building AI that is elegant, honest, and built to last.
            </p>
          </div>

          {/* Image column */}
          <ImagePlaceholder
            src={storyImg}
            alt="The Paarambi AI team collaborating"
            icon="users"
            aspect="4/3"
            mono
          />
        </div>
      </SectionWrapper>

      {/* ── 3. WHAT WE BELIEVE (PRINCIPLES) ─────────────────────────────────── */}
      <SectionWrapper tone="base" aria-labelledby="about-principles-heading">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2
              id="about-principles-heading"
              className="font-display font-semibold text-headline-lg text-on-surface"
            >
              What we believe
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Four principles shape every decision we make — from scoping a project to choosing a
              deployment strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
            {PRINCIPLES.map((principle) => (
              <Card key={principle.num} as="article" padding="md" className="flex flex-col gap-4">
                <span
                  className="font-display font-bold text-display-lg text-primary/20 leading-none select-none"
                  aria-hidden="true"
                >
                  {principle.num}
                </span>
                <h3 className="font-display font-semibold text-headline-md text-on-surface">
                  {principle.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">{principle.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── 4. THE METHOD (6 I'S) ────────────────────────────────────────────── */}
      <SectionWrapper tone="contrast" aria-labelledby="about-method-heading">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2
              id="about-method-heading"
              className="font-display font-semibold text-headline-lg text-on-surface"
            >
              The method
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Every Paarambi AI engagement follows the same six-step flow — the 6&nbsp;I's — so you
              always know where we are and what comes next.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter list-none">
            {METHOD_STEPS.map((step) => (
              <li
                key={step.num}
                className="flex flex-col gap-4 bg-surface rounded-lg p-6 border border-outline-variant shadow-e1"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary font-display font-bold text-label-md shrink-0"
                    aria-hidden="true"
                  >
                    {step.num}
                  </span>
                  <Icon
                    name={step.icon}
                    size={20}
                    className="text-primary"
                    label={step.title}
                  />
                  <h3 className="font-display font-semibold text-headline-md text-on-surface">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </SectionWrapper>

      {/* ── 5. BY THE NUMBERS ────────────────────────────────────────────────── */}
      <SectionWrapper tone="base" aria-labelledby="about-attributes-heading">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2
              id="about-attributes-heading"
              className="font-display font-semibold text-headline-lg text-on-surface"
            >
              What defines us
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              A few things that are true about every Paarambi AI engagement, not as metrics but as
              commitments.
            </p>
          </div>

          <MetricGroup
            items={STUDIO_ATTRIBUTES}
            size="lg"
            aria-label="Studio attributes"
          />
        </div>
      </SectionWrapper>

      {/* ── 6. FINAL CTA ─────────────────────────────────────────────────────── */}
      <SectionWrapper tone="inverse" aria-labelledby="about-cta-heading">
        <div className="flex flex-col items-center text-center gap-8 max-w-2xl mx-auto">
          <div className="flex flex-col gap-4">
            <h2
              id="about-cta-heading"
              className="font-display font-semibold text-headline-lg text-on-inverse"
            >
              Ready to build something that matters?
            </h2>
            <p className="font-body text-body-lg text-on-inverse-variant">
              Tell us about your challenge. We will tell you honestly what AI can do — and what it
              cannot — and propose the simplest path that actually works.
            </p>
          </div>

          <Link
            to="/contact"
            className={buttonClasses('primary', 'lg')}
          >
            Start a conversation
            <Icon name="arrow-right" size={20} aria-hidden />
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
