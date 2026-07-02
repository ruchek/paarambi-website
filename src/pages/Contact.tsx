import { useId, useRef, useState } from 'react';
import { Seo } from '@/utils/seo';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, type IconName } from '@/components/Icon';
import { Input, Textarea } from '@/components/Input';
import { Checkbox } from '@/components/Checkbox';
import { SectionWrapper } from '@/components/SectionWrapper';
import { toast } from '@/components/Toaster';
import { COMPLIANCE } from '@/constants/nav';
import { submitContactForm } from '@/utils/contact';
import { isRateLimited, MIN_FILL_MS } from '@/utils/antiAbuse';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_ROWS: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: 'mail', label: 'General enquiries', value: 'hello@paarambi.ai', href: 'mailto:hello@paarambi.ai' },
  {
    icon: 'shield-check',
    label: 'Data protection',
    value: COMPLIANCE.grievanceEmail,
    href: `mailto:${COMPLIANCE.grievanceEmail}`,
  },
  {
    icon: 'map-pin',
    label: 'Office',
    value: 'Pune, Maharashtra, India',
    href: 'https://www.google.com/maps/search/?api=1&query=Paarambi+Pune',
  },
];

const NEXT_STEPS = [
  'We read your message and route it to a senior engineer — usually within a few hours.',
  'A short call to understand the problem, constraints, and what success looks like.',
  'A clear, scoped proposal with timeline and approach within one business day.',
];

const TRUST_POINTS: { icon: IconName; text: string }[] = [
  { icon: 'check-circle', text: 'One business day response' },
  { icon: 'check-circle', text: 'Senior engineers, not account managers' },
  { icon: 'shield-check', text: 'NDA-ready on request' },
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

function ContactForm() {
  const headingId = useId();
  const [fields, setFields] = useState({ name: '', email: '', company: '', message: '', consent: false });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honey, setHoney] = useState('');
  const mountedAt = useRef(Date.now());

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!fields.name.trim()) e.name = 'Your name is required.';
    if (!fields.email.trim()) e.email = 'Email address is required.';
    else if (!EMAIL_RE.test(fields.email.trim())) e.email = 'Please enter a valid email address.';
    if (!fields.message.trim()) e.message = 'Please include a message.';
    else if (fields.message.trim().length < 10) e.message = 'Message must be at least 10 characters.';
    if (!fields.consent) e.consent = 'Please agree to the privacy notice so we can respond.';
    return e;
  }

  async function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      toast.error('Please fix the highlighted fields.');
      return;
    }
    if (honey) {
      setSubmitted(true); // honeypot tripped — pretend success, send nothing
      return;
    }
    if (Date.now() - mountedAt.current < MIN_FILL_MS) {
      toast.error('That was a little too quick — please try again.');
      return;
    }
    if (isRateLimited('paarambi-contact-submits')) {
      toast.error('Too many attempts. Please try again in a few minutes.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactForm({
        name: fields.name.trim(),
        email: fields.email.trim(),
        company: fields.company.trim() || undefined,
        message: fields.message.trim(),
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success('Message sent', { description: 'A senior engineer will reply within one business day.' });
      } else {
        throw new Error(res.error || 'Submission failed');
      }
    } catch {
      toast.error('Could not send your message', { description: 'Please try again, or email hello@paarambi.ai.' });
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setFields({ name: '', email: '', company: '', message: '', consent: false });
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <Card as="div" padding="lg" role="status" aria-live="polite" className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Icon name="check-circle" size={24} className="text-primary" />
          </span>
          <h2 className="font-display text-headline-md font-bold text-on-surface">Message received.</h2>
        </div>
        <p className="text-body-lg text-on-surface-variant">
          Thank you for reaching out. A senior engineer will review your message and reply within one
          business day.
        </p>
        <div>
          <Button variant="secondary" onClick={reset}>
            Send another message
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <h2 id={headingId} className="mb-8 font-display text-headline-md font-bold text-on-surface">
        Start a conversation
      </h2>
      <form aria-labelledby={headingId} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {/* Honeypot — hidden from users & assistive tech; only bots fill it. */}
        <input
          type="text"
          name="_company_url"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honey}
          onChange={(ev) => setHoney(ev.target.value)}
          style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
        />
        <Input
          label="Your Name"
          type="text"
          autoComplete="name"
          placeholder="Ada Lovelace"
          value={fields.name}
          onChange={(ev) => setFields((p) => ({ ...p, name: ev.target.value }))}
          error={errors.name}
        />
        <Input
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={fields.email}
          onChange={(ev) => setFields((p) => ({ ...p, email: ev.target.value }))}
          error={errors.email}
        />
        <Input
          label="Company (optional)"
          type="text"
          autoComplete="organization"
          placeholder="Your company"
          value={fields.company}
          onChange={(ev) => setFields((p) => ({ ...p, company: ev.target.value }))}
          hint="Leave blank if you are an individual."
        />
        <Textarea
          label="Message"
          placeholder="Tell us about the problem you want to solve."
          rows={5}
          value={fields.message}
          onChange={(ev) => setFields((p) => ({ ...p, message: ev.target.value }))}
          error={errors.message}
          hint={!errors.message ? 'Minimum 10 characters.' : undefined}
        />
        <Checkbox
          checked={fields.consent}
          onChange={(ev) => {
            const checked = ev.target.checked;
            setFields((p) => ({ ...p, consent: checked }));
            if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
          }}
          error={errors.consent}
          label={
            <>
              I consent to {COMPLIANCE.legalEntity} processing the details above to respond to my
              enquiry, as described in the{' '}
              <a href="/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
                Privacy Policy
              </a>
              . I can withdraw consent at any time.
            </>
          }
        />
        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            aria-busy={submitting}
            rightIcon={submitting ? undefined : <Icon name="arrow-right" size={20} />}
          >
            {submitting ? 'Sending…' : 'Send message'}
          </Button>
        </div>
      </form>
    </div>
  );
}

function ContactDetails() {
  return (
    <div className="flex flex-col gap-8">
      <Card as="div" padding="md">
        <h2 className="mb-6 font-display text-headline-md font-bold text-on-surface">Get in touch</h2>
        <ul className="flex flex-col gap-5" aria-label="Contact channels">
          {CONTACT_ROWS.map(({ icon, label, value, href }) => (
            <li key={label} className="flex items-start gap-4">
              <span
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10"
                aria-hidden="true"
              >
                <Icon name={icon} size={18} className="text-primary" />
              </span>
              <div className="min-w-0">
                <p className="mb-0.5 font-display text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                  {label}
                </p>
                <a
                  href={href}
                  className="break-words text-body-md text-on-surface transition-colors hover:text-primary"
                >
                  {value}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card as="div" padding="md">
        <h3 className="mb-6 font-display text-label-md font-semibold uppercase tracking-wider text-on-surface-variant">
          What happens next
        </h3>
        <ol className="flex flex-col gap-5" aria-label="Process steps after contacting us">
          {NEXT_STEPS.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="font-display text-label-sm font-bold">{i + 1}</span>
              </span>
              <p className="pt-1 text-body-md text-on-surface-variant">{step}</p>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description="Start a conversation with Paarambi AI — an applied-AI studio in Pune. We reply within one business day."
      />

      <header className="border-b border-outline-variant bg-surface">
        <div className="container-app py-20 md:py-24">
          <div className="max-w-2xl animate-fade-up">
            <Chip dot tone="primary" variant="soft" className="mb-8">
              Get in touch
            </Chip>
            <h1 className="mb-6 font-display text-display-lg font-bold tracking-tight text-on-surface">
              Let&apos;s build something <span className="text-primary">useful.</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Tell us about the problem you want to solve. No sales scripts, no middlemen — you talk
              to the people who build.
            </p>
          </div>
        </div>
      </header>

      <SectionWrapper tone="base" aria-label="Contact form and details">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <ContactForm />
          <ContactDetails />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="contrast">
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-gutter" aria-label="Why work with us">
          {TRUST_POINTS.map(({ icon, text }) => (
            <li key={text} className="flex items-center gap-4">
              <Icon name={icon} size={20} className="shrink-0 text-primary" />
              <span className="text-body-md text-on-surface-variant">{text}</span>
            </li>
          ))}
        </ul>
      </SectionWrapper>
    </>
  );
}
