import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { buttonClasses } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, type IconName } from '@/components/Icon';
import { BentoGrid, BentoItem } from '@/components/BentoGrid';
import { SectionWrapper } from '@/components/SectionWrapper';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import heroImg from '@/assets/images/data-pipeline.jpg';
import dataViz from '@/assets/images/cloud-infrastructure.jpg';

const DATA_CAPS: { icon: IconName; label: string }[] = [
  { icon: 'database', label: 'Data pipelines & ELT' },
  { icon: 'layers', label: 'Warehousing & modeling' },
  { icon: 'chart', label: 'Dashboards & BI' },
  { icon: 'target', label: 'Decision intelligence' },
];

const AUTOMATION_BLOCKS = [
  { title: 'Workflow automation', body: 'Replace manual, repetitive steps with reliable automations across your tools.' },
  { title: 'Agentic operations', body: 'AI agents that triage, draft, and act — with a human in the loop where it matters.' },
  { title: 'System integrations', body: 'Connect the systems you already run so data and actions flow without copy-paste.' },
];

export default function DataAutomation() {
  return (
    <>
      <Seo
        title="Data & Intelligent Automation"
        path="/services/data-automation"
        description="Data engineering, analytics, and intelligent automation by Paarambi AI — pipelines, warehousing, dashboards, decision intelligence, and agentic workflows."
        keywords={['data engineering', 'analytics', 'data pipelines', 'intelligent automation', 'agentic workflows', 'integrations']}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Data & Intelligent Automation',
            provider: { '@type': 'Organization', name: 'Paarambi AI', url: 'https://paarambi.ai/' },
            areaServed: 'Worldwide',
            url: 'https://paarambi.ai/services/data-automation',
            description: 'Data engineering and analytics (pipelines, warehousing, dashboards, decision intelligence) plus intelligent, agentic automation and integrations.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://paarambi.ai/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://paarambi.ai/services' },
              { '@type': 'ListItem', position: 3, name: 'Data & Intelligent Automation', item: 'https://paarambi.ai/services/data-automation' },
            ],
          },
        ]}
      />

      {/* Hero */}
      <SectionWrapper tone="base" containerClassName="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center" className="pt-24 pb-16 md:pt-28">
        <div className="animate-fade-up">
          <Chip dot tone="primary" variant="soft" className="mb-6">
            Data &amp; Automation
          </Chip>
          <h1 className="mb-6 font-display text-display-xl font-bold tracking-tight text-on-surface">
            Turn data into <span className="text-primary">decisions and action.</span>
          </h1>
          <p className="mb-8 max-w-xl text-body-lg text-on-surface-variant">
            Clean pipelines, trustworthy analytics, and automation that takes the busywork off your
            team — the unglamorous foundation that makes AI actually pay off.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={buttonClasses('primary', 'lg')}>
              Start a conversation
              <Icon name="arrow-right" size={20} />
            </Link>
            <Link to="/services" className={buttonClasses('secondary', 'lg')}>
              All services
            </Link>
          </div>
        </div>
        <ImagePlaceholder src={heroImg} alt="Data and automation illustration" aspect="4/3" icon="chart" loading="eager" mono />
      </SectionWrapper>

      {/* Data & Analytics */}
      <SectionWrapper id="data-analytics" tone="low" className="scroll-mt-24" aria-labelledby="data-h">
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="mb-3 block font-display text-label-md font-semibold uppercase tracking-wider text-primary">
              Capability 01
            </span>
            <h2 id="data-h" className="mb-5 font-display text-headline-lg font-bold text-on-surface">
              Data &amp; analytics
            </h2>
            <p className="mb-8 text-body-md text-on-surface-variant">
              We make your data dependable and legible — so the numbers your team acts on are ones
              they can trust.
            </p>
            <ul className="flex flex-col gap-4">
              {DATA_CAPS.map(({ icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon name={icon} size={20} className="shrink-0 text-primary" aria-hidden />
                  <span className="font-display font-semibold text-on-surface">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ImagePlaceholder src={dataViz} alt="Data pipeline and dashboard visualization" aspect="16/10" icon="database" mono />
          </div>
        </div>
      </SectionWrapper>

      {/* Intelligent Automation */}
      <SectionWrapper id="intelligent-automation" tone="base" className="scroll-mt-24" aria-labelledby="auto-h">
        <div className="mb-12 max-w-2xl">
          <span className="mb-3 block font-display text-label-md font-semibold uppercase tracking-wider text-primary">
            Capability 02
          </span>
          <h2 id="auto-h" className="mb-5 font-display text-headline-lg font-bold text-on-surface">
            Intelligent automation
          </h2>
          <p className="text-body-md text-on-surface-variant">
            We remove the repetitive work that slows teams down — with automations and agents that are
            reliable, observable, and easy to supervise.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {AUTOMATION_BLOCKS.map((b, i) => (
            <Card key={b.title} as="article" padding="lg">
              <span className="mb-4 block font-display text-label-sm font-semibold text-primary">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-3 font-display text-headline-md font-bold text-on-surface">{b.title}</h3>
              <p className="text-body-md text-on-surface-variant">{b.body}</p>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Bento */}
      <SectionWrapper tone="low">
        <h2 className="mb-10 text-center font-display text-headline-lg font-bold text-on-surface">
          From raw data to real outcomes
        </h2>
        <BentoGrid>
          <BentoItem colSpan={2} tone="surface">
            <div>
              <Icon name="layers" size={32} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">One source of truth</h3>
              <p className="max-w-md text-body-md text-on-surface-variant">
                We consolidate scattered data into a clean, modeled layer your whole team can rely on.
              </p>
            </div>
          </BentoItem>
          <BentoItem tone="primary">
            <Icon name="workflow" size={28} />
            <div>
              <h3 className="mb-2 font-display text-headline-md font-bold">Human-in-the-loop</h3>
              <p className="text-body-md text-on-primary">Automation that asks for a person when judgment is needed.</p>
            </div>
          </BentoItem>
          <BentoItem tone="outline">
            <Icon name="shield-check" size={28} className="mb-4 text-primary" />
            <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">Auditable</h3>
            <p className="text-body-md text-on-surface-variant">Every automated action is logged and reversible.</p>
          </BentoItem>
          <BentoItem colSpan={2} tone="surface">
            <div>
              <Icon name="trending" size={32} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">Compounding returns</h3>
              <p className="max-w-md text-body-md text-on-surface-variant">
                Each automation frees time that funds the next — value that builds quarter over quarter.
              </p>
            </div>
          </BentoItem>
        </BentoGrid>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper tone="inverse" containerClassName="text-center">
        <h2 className="mx-auto mb-6 max-w-2xl font-display text-display-lg font-bold">
          Ready to put your data to work?
        </h2>
        <Link to="/contact" className={buttonClasses('primary', 'lg')}>
          Start a conversation
          <Icon name="arrow-right" size={20} />
        </Link>
      </SectionWrapper>
    </>
  );
}
