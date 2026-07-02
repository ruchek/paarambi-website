import { Link } from 'react-router-dom';
import { Seo } from '@/utils/seo';
import { buttonClasses } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, type IconName } from '@/components/Icon';
import { BentoGrid, BentoItem } from '@/components/BentoGrid';
import { SectionWrapper } from '@/components/SectionWrapper';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import heroImg from '@/assets/images/aidata-hero-ai.jpg';

const GENAI_CAPS: { icon: IconName; label: string }[] = [
  { icon: 'search', label: 'Retrieval & semantic search (RAG)' },
  { icon: 'chat', label: 'Copilots & assistants' },
  { icon: 'workflow', label: 'Multi-step agents' },
  { icon: 'spark', label: 'Fine-tuning & adaptation' },
  { icon: 'shield-check', label: 'Evals & guardrails' },
];

const ML_BLOCKS = [
  { title: 'Predictive modeling', body: 'Forecasting, scoring, and recommendation models trained and validated on your own data.' },
  { title: 'Computer vision', body: 'Detection, classification, and OCR pipelines for images, documents, and video.' },
  { title: 'MLOps & monitoring', body: 'Reproducible training, deployment, drift detection, and observability so models keep working.' },
];

export default function GenAiMl() {
  return (
    <>
      <Seo
        title="Generative AI & Machine Learning"
        path="/services/genai-ml"
        description="Generative AI and machine learning by Paarambi AI — production copilots, RAG, agents, fine-tuning, predictive models, computer vision, and MLOps."
        keywords={['generative AI', 'LLM apps', 'RAG', 'AI agents', 'machine learning', 'MLOps', 'computer vision']}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Generative AI & Machine Learning',
            provider: { '@type': 'Organization', name: 'Paarambi AI', url: 'https://paarambi.ai/' },
            areaServed: 'Worldwide',
            url: 'https://paarambi.ai/services/genai-ml',
            description: 'Production generative-AI/LLM applications (RAG, agents, fine-tuning) and machine learning (predictive models, computer vision, MLOps).',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://paarambi.ai/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://paarambi.ai/services' },
              { '@type': 'ListItem', position: 3, name: 'Generative AI & Machine Learning', item: 'https://paarambi.ai/services/genai-ml' },
            ],
          },
        ]}
      />

      {/* Hero */}
      <SectionWrapper tone="base" containerClassName="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center" className="pt-24 pb-16 md:pt-28">
        <div className="animate-fade-up">
          <Chip dot tone="primary" variant="soft" className="mb-6">
            Generative AI &amp; ML
          </Chip>
          <h1 className="mb-6 font-display text-display-xl font-bold tracking-tight text-on-surface">
            Models that <span className="text-primary">earn their keep.</span>
          </h1>
          <p className="mb-8 max-w-xl text-body-lg text-on-surface-variant">
            From large language models to classic machine learning, we build the system around the
            model — the retrieval, evals, guardrails, and monitoring that make AI dependable in
            production.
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
        <ImagePlaceholder src={heroImg} alt="Generative AI and machine learning illustration" aspect="4/3" icon="brain" loading="eager" mono />
      </SectionWrapper>

      {/* Generative AI */}
      <SectionWrapper id="generative-ai" tone="low" className="scroll-mt-24" aria-labelledby="genai-h">
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="mb-3 block font-display text-label-md font-semibold uppercase tracking-wider text-primary">
              Capability 01
            </span>
            <h2 id="genai-h" className="mb-5 font-display text-headline-lg font-bold text-on-surface">
              Generative AI &amp; LLM apps
            </h2>
            <p className="mb-8 text-body-md text-on-surface-variant">
              We move past prototypes to assistants and retrieval systems people actually rely on —
              grounded in your content, measured for quality, and safe to ship.
            </p>
            <ul className="flex flex-col gap-4">
              {GENAI_CAPS.map(({ icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon name={icon} size={20} className="shrink-0 text-primary" aria-hidden />
                  <span className="font-display font-semibold text-on-surface">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
              <Card as="article" interactive padding="lg" className="flex flex-col justify-between">
                <div className="mb-10">
                  <h3 className="mb-3 font-display text-headline-md font-bold text-on-surface">Enterprise RAG</h3>
                  <p className="text-body-md text-on-surface-variant">
                    Accurate retrieval over your documents and data, with citations and access controls.
                  </p>
                </div>
                <Icon name="search" size={36} className="text-primary" />
              </Card>
              <Card as="article" interactive padding="lg" className="flex flex-col justify-between">
                <div className="mb-10">
                  <h3 className="mb-3 font-display text-headline-md font-bold text-on-surface">Agentic workflows</h3>
                  <p className="text-body-md text-on-surface-variant">
                    Multi-step agents that call your tools and APIs to complete real tasks, safely.
                  </p>
                </div>
                <Icon name="workflow" size={36} className="text-primary" />
              </Card>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Machine Learning */}
      <SectionWrapper id="machine-learning" tone="base" className="scroll-mt-24" aria-labelledby="ml-h">
        <div className="mb-12 max-w-2xl">
          <span className="mb-3 block font-display text-label-md font-semibold uppercase tracking-wider text-primary">
            Capability 02
          </span>
          <h2 id="ml-h" className="mb-5 font-display text-headline-lg font-bold text-on-surface">Machine learning</h2>
          <p className="text-body-md text-on-surface-variant">
            Not everything needs an LLM. When a tuned model is the right tool, we build it properly —
            and keep it healthy after launch.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {ML_BLOCKS.map((b, i) => (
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

      {/* Sub-capabilities bento */}
      <SectionWrapper tone="low">
        <h2 className="mb-10 text-center font-display text-headline-lg font-bold text-on-surface">
          Built for the real world
        </h2>
        <BentoGrid>
          <BentoItem colSpan={2} tone="surface">
            <div>
              <Icon name="shield-check" size={32} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">Evals &amp; guardrails</h3>
              <p className="max-w-md text-body-md text-on-surface-variant">
                Every system ships with an evaluation harness and safety guardrails, so quality is
                measured, not assumed.
              </p>
            </div>
          </BentoItem>
          <BentoItem tone="primary">
            <Icon name="cpu" size={28} />
            <div>
              <h3 className="mb-2 font-display text-headline-md font-bold">Cost-aware</h3>
              <p className="text-body-md text-on-primary">Right-sized models and caching to keep inference affordable.</p>
            </div>
          </BentoItem>
          <BentoItem tone="outline">
            <Icon name="database" size={28} className="mb-4 text-primary" />
            <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">Your data, your models</h3>
            <p className="text-body-md text-on-surface-variant">Private deployments and clear data boundaries by default.</p>
          </BentoItem>
          <BentoItem colSpan={2} tone="surface">
            <div>
              <Icon name="chart" size={32} className="mb-4 text-primary" />
              <h3 className="mb-2 font-display text-headline-md font-bold text-on-surface">Observability</h3>
              <p className="max-w-md text-body-md text-on-surface-variant">
                Tracing, metrics, and drift detection so you can see what the system is doing and why.
              </p>
            </div>
          </BentoItem>
        </BentoGrid>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper tone="inverse" containerClassName="text-center">
        <h2 className="mx-auto mb-6 max-w-2xl font-display text-display-lg font-bold">
          Have a use case in mind?
        </h2>
        <Link to="/contact" className={buttonClasses('primary', 'lg')}>
          Start a conversation
          <Icon name="arrow-right" size={20} />
        </Link>
      </SectionWrapper>
    </>
  );
}
