import type { IconName } from '@/components/Icon';

// Brand line-art icons (rendered solid black via the `img-black` filter).
import genaiIcon from '@/assets/images/icons/ai_integration.png';
import mlIcon from '@/assets/images/icons/modern_app.png';
import dataIcon from '@/assets/images/icons/database.png';
import automationIcon from '@/assets/images/icons/cloud.png';

/** Core AI disciplines + the engagement method. Original content for Paarambi AI. */

export interface Discipline {
  slug: string;
  /** Inline SVG fallback icon (kept for non-image contexts). */
  icon: IconName;
  /** Black-rendered line-art icon image for the service cards. */
  image: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Route (with section anchor) for the dedicated service page. */
  to: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    slug: 'generative-ai',
    icon: 'spark',
    image: genaiIcon,
    title: 'Generative AI & LLM Apps',
    blurb: 'Production copilots, assistants, and retrieval systems built on large language models.',
    tags: ['RAG & SEARCH', 'AGENTS & COPILOTS', 'FINE-TUNING'],
    to: '/services/genai-ml#generative-ai',
  },
  {
    slug: 'machine-learning',
    icon: 'brain',
    image: mlIcon,
    title: 'Machine Learning',
    blurb: 'Predictive models, computer vision, and MLOps that hold up in the real world.',
    tags: ['PREDICTIVE MODELS', 'COMPUTER VISION', 'MLOPS'],
    to: '/services/genai-ml#machine-learning',
  },
  {
    slug: 'data-analytics',
    icon: 'chart',
    image: dataIcon,
    title: 'Data & Analytics',
    blurb: 'Pipelines and decision intelligence that turn raw data into a competitive edge.',
    tags: ['DATA PIPELINES', 'WAREHOUSING', 'DASHBOARDS'],
    to: '/services/data-automation#data-analytics',
  },
  {
    slug: 'intelligent-automation',
    icon: 'workflow',
    image: automationIcon,
    title: 'Intelligent Automation',
    blurb: 'Agentic workflows and integrations that take the busywork off your team.',
    tags: ['WORKFLOW AUTOMATION', 'AGENTIC OPS', 'INTEGRATIONS'],
    to: '/services/data-automation#intelligent-automation',
  },
];

export interface Metric {
  value: string;
  label: string;
}

/**
 * The Paarambi method — the brand's "6 I's", adapted as the engagement flow.
 * Original descriptions.
 */
export interface MethodStep {
  num: string;
  icon: IconName;
  title: string;
  body: string;
}

export const METHOD_STEPS: MethodStep[] = [
  { num: '01', icon: 'lightbulb', title: 'Imagine', body: 'We start with the outcome you want, not the technology — and picture what "great" looks like.' },
  { num: '02', icon: 'spark', title: 'Ideate', body: 'We shape options, pressure-test feasibility, and choose the most elegant, reliable path.' },
  { num: '03', icon: 'target', title: 'Invest', body: 'We commit senior people and effort where it compounds — prototypes that earn the next step.' },
  { num: '04', icon: 'chat', title: 'Interact', body: 'We build with you in the loop, shipping in increments you can see, use, and steer.' },
  { num: '05', icon: 'chart', title: 'Impact', body: 'We measure what matters and tune until the system moves your real-world numbers.' },
  { num: '06', icon: 'rocket', title: 'Inspire', body: 'We leave you with systems, knowledge, and momentum your team can carry forward.' },
];
