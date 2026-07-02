/** "What we believe" + "How we think" content (Home). Original to Paarambi AI. */

export interface Principle {
  num: string;
  title: string;
  body: string;
}

export const PRINCIPLES: Principle[] = [
  {
    num: '01',
    title: 'Outcomes over hype',
    body: 'AI is a means, not the goal. We pick the simplest approach that moves your real numbers, and we say so when a model is the wrong answer.',
  },
  {
    num: '02',
    title: 'Production from day one',
    body: 'We build for reliability, monitoring, and cost from the first sprint — not a demo you can never ship.',
  },
  {
    num: '03',
    title: 'Senior, hands-on partners',
    body: 'You work directly with the people who build. No layers, no signal loss between strategy and code.',
  },
  {
    num: '04',
    title: 'Responsible by design',
    body: 'Privacy, transparency, and human oversight are built in, so the systems we ship earn trust.',
  },
];

export const FIRST_PRINCIPLES: Principle[] = [
  {
    num: '01',
    title: 'Make the complex usable',
    body: 'The hard part of AI is rarely the model — it is the workflow around it. We design for the person who has to use it.',
  },
  {
    num: '02',
    title: 'Build to evolve',
    body: 'Models, data, and needs change. We architect systems that adapt without being rebuilt every quarter.',
  },
];
