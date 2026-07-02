import { useState } from 'react';
import { Seo } from '@/utils/seo';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Input, Textarea } from '@/components/Input';
import { Checkbox } from '@/components/Checkbox';
import { MetricStat, MetricGroup } from '@/components/MetricStat';
import { DataTable, type Column } from '@/components/DataTable';
import { Modal } from '@/components/Modal';
import { BentoGrid, BentoItem } from '@/components/BentoGrid';

type Tier = { tier: string; model: string; sla: string; calls: string };
const TIERS: Tier[] = [
  { tier: 'Starter', model: 'Compact LLM', sla: '99.5%', calls: '50,000' },
  { tier: 'Growth', model: 'Frontier LLM', sla: '99.9%', calls: '500,000' },
  { tier: 'Enterprise', model: 'Custom', sla: '99.95%', calls: '5,000,000' },
];
const TIER_COLS: Column<Tier>[] = [
  { key: 'tier', header: 'Tier', width: '12rem' },
  { key: 'model', header: 'Default model' },
  { key: 'sla', header: 'Uptime SLA', align: 'center' },
  { key: 'calls', header: 'Monthly calls', align: 'right' },
];

const SURFACES = [
  ['background', '--color-background'],
  ['surface-container-low', '--color-surface-container-low'],
  ['surface-container', '--color-surface-container'],
  ['surface-container-high', '--color-surface-container-high'],
  ['inverse-surface', '--color-inverse-surface'],
] as const;
const ACCENTS = [
  ['primary', 'var(--color-primary)', 'var(--color-on-primary)'],
  ['primary-container', 'var(--color-primary-container)', 'var(--color-on-primary-container)'],
  ['secondary', 'var(--color-secondary)', 'var(--color-on-secondary)'],
  ['error', 'var(--color-error)', 'var(--color-on-error)'],
] as const;
const TYPE = [
  ['text-display-xl', 'display-xl · Dosis 700'],
  ['text-display-lg', 'display-lg · Dosis 700'],
  ['text-headline-lg', 'headline-lg · Dosis 600'],
  ['text-headline-md', 'headline-md · Dosis 600'],
  ['text-body-lg font-body', 'body-lg · Open Sans'],
  ['text-body-md font-body', 'body-md · Open Sans'],
  ['text-label-md font-body uppercase', 'label-md · Open Sans'],
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-outline-variant py-12">
      <h2 className="mb-8 font-display text-label-md font-semibold uppercase tracking-wider text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Seo title="Style Guide" noindex path="/styleguide" />
      <div className="container-app py-section">
        <header className="mb-8">
          <h1 className="font-display text-display-lg font-bold">Paarambi AI — Style Guide</h1>
          <p className="mt-4 max-w-2xl text-body-lg text-on-surface-variant">
            Living reference for the design system. Every value flows from{' '}
            <code className="font-display text-primary">tokens.css</code>.
          </p>
        </header>

        <Section title="Surfaces">
          <div className="grid grid-cols-2 gap-gutter sm:grid-cols-5">
            {SURFACES.map(([name, v]) => (
              <div key={name} className="overflow-hidden rounded-lg border border-outline-variant">
                <div className="h-20" style={{ background: `var(${v})` }} />
                <div className="bg-surface p-3">
                  <p className="font-display text-label-sm">{name}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Accents">
          <div className="grid grid-cols-2 gap-gutter sm:grid-cols-4">
            {ACCENTS.map(([name, bg, fg]) => (
              <div key={name} className="flex h-28 flex-col justify-end rounded-lg border border-outline-variant p-3" style={{ background: bg, color: fg }}>
                <p className="font-display text-label-sm">{name}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Type scale">
          <div className="space-y-6">
            {TYPE.map(([cls, label]) => (
              <div key={label} className="border-b border-outline-variant/60 pb-6">
                <p className="mb-2 font-display text-label-sm text-on-surface-variant">{label}</p>
                <p className={cls}>Applied AI, beautifully delivered</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-6">
            <Button rightIcon={<Icon name="arrow-right" size={18} />}>Start a conversation</Button>
            <Button variant="secondary">Explore services</Button>
            <Button variant="ghost" rightIcon={<Icon name="trending" size={18} />}>Learn more</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Chips">
          <div className="flex flex-wrap items-center gap-4">
            <Chip>Applied AI</Chip>
            <Chip dot>Live</Chip>
            <Chip variant="solid">New</Chip>
            <Chip tone="secondary">GenAI</Chip>
            <Chip tone="neutral">Research</Chip>
            <Chip variant="outline">Pune</Chip>
          </div>
        </Section>

        <Section title="Metrics">
          <div className="space-y-10">
            <div className="flex flex-wrap gap-12">
              <MetricStat value="6" label="Step method" />
              <MetricStat value="1 day" label="Response time" size="md" />
            </div>
            <MetricGroup items={[{ value: 'Pune', label: 'Based in' }, { value: 'Senior', label: 'Led by' }, { value: 'End-to-end', label: 'Delivery' }]} />
          </div>
        </Section>

        <Section title="Cards">
          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-3">
            <Card as="article">
              <Icon name="spark" size={28} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold">Generative AI</h3>
              <p className="text-body-md text-on-surface-variant">Copilots, RAG, and agents built for production.</p>
            </Card>
            <Card as="article" interactive>
              <Icon name="brain" size={28} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold">Machine learning</h3>
              <p className="text-body-md text-on-surface-variant">Predictive models, vision, and MLOps. (interactive)</p>
            </Card>
            <Card as="article" padding="lg">
              <Icon name="chart" size={28} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold">Data & analytics</h3>
              <p className="text-body-md text-on-surface-variant">Pipelines and decision intelligence.</p>
            </Card>
          </div>
        </Section>

        <Section title="Inputs">
          <div className="grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            <Input label="Work Email" type="email" placeholder="you@company.com" hint="We reply within one business day." />
            <Input label="Company" type="text" placeholder="Your company" error="Company name is required." />
            <Textarea label="Message" placeholder="Tell us about your project." rows={4} containerClassName="sm:col-span-2" />
            <Checkbox containerClassName="sm:col-span-2" label={<>I agree to the <a href="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</a>.</>} />
          </div>
        </Section>

        <Section title="Data table">
          <DataTable<Tier> columns={TIER_COLS} data={TIERS} caption="Illustrative service tiers" getRowKey={(r) => r.tier} />
        </Section>

        <Section title="Bento grid">
          <BentoGrid>
            <BentoItem colSpan={2} tone="surface">
              <div>
                <Icon name="spark" size={32} className="mb-4 text-primary" />
                <h3 className="mb-2 font-display text-headline-md font-bold">Applied AI</h3>
                <p className="text-body-md text-on-surface-variant">From idea to measurable impact.</p>
              </div>
            </BentoItem>
            <BentoItem tone="primary">
              <h3 className="font-display text-headline-md font-bold">Pune, India</h3>
            </BentoItem>
            <BentoItem colSpan={3} tone="secondary">
              <p className="font-display text-headline-md font-bold">Applied AI, beautifully delivered.</p>
            </BentoItem>
          </BentoGrid>
        </Section>

        <Section title="Modal">
          <Button onClick={() => setOpen(true)}>Book an intro call</Button>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Book an intro call"
            footer={
              <>
                <Button variant="ghost" onClick={() => setOpen(false)}>Maybe later</Button>
                <Button variant="primary" onClick={() => setOpen(false)}>Confirm</Button>
              </>
            }
          >
            <p className="text-body-md text-on-surface-variant">
              A 30-minute call with a Paarambi AI engineer — your problem, our thinking. No pitch decks.
            </p>
          </Modal>
        </Section>
      </div>
    </>
  );
}
