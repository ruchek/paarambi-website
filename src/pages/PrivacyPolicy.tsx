import type { ReactNode } from 'react';
import { Seo } from '@/utils/seo';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Chip } from '@/components/Chip';
import { BRAND, COMPLIANCE } from '@/constants/nav';

function Clause({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="mb-4 font-display text-headline-md font-bold text-on-surface">
        {title}
      </h2>
      <div className="space-y-4 text-body-md text-on-surface-variant [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_strong]:text-on-surface">
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicy() {
  const mail = `mailto:${COMPLIANCE.grievanceEmail}`;
  return (
    <>
      <Seo
        title="Privacy Policy"
        path="/privacy"
        description={`How ${BRAND.name} collects, uses, and protects your personal data, and your rights under India's DPDP Act and the GDPR.`}
      />

      <SectionWrapper tone="low" className="pt-28">
        <div className="max-w-3xl">
          <Chip dot tone="primary" variant="soft" className="mb-6">
            Data Protection
          </Chip>
          <h1 className="mb-4 font-display text-display-lg font-bold text-on-surface">Privacy Policy</h1>
          <p className="text-body-lg text-on-surface-variant">
            This notice explains how {COMPLIANCE.legalEntity} ({BRAND.name}) collects, uses, shares,
            and protects your personal data, and the rights you have. We apply one consistent standard
            to everyone and comply with the laws that apply to you, including India&apos;s Digital
            Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;) and, for visitors in the
            EEA and UK, the EU/UK General Data Protection Regulation (the &ldquo;GDPR&rdquo;).
          </p>
          <p className="mt-4 font-display text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
            Effective {COMPLIANCE.effectiveDate}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="base">
        <div className="max-w-3xl space-y-12">
          <Clause id="who-we-are" title="1. Who we are">
            <p>
              {COMPLIANCE.legalEntity}, operating as {BRAND.name}, is the <strong>data controller</strong>{' '}
              (the &ldquo;Data Fiduciary&rdquo; under the DPDP Act) responsible for your personal data.
              We are based in {COMPLIANCE.jurisdiction}. Contact us at <a href={mail}>{COMPLIANCE.grievanceEmail}</a>.
            </p>
          </Clause>

          <Clause id="scope" title="2. Who and where this applies">
            <p>
              This notice applies to visitors worldwide. Your specific statutory rights depend on where
              you live and which law applies; where laws differ we apply the most favourable protection
              where practical.
            </p>
          </Clause>

          <Clause id="data-we-collect" title="3. Personal data we collect">
            <p>We collect only what you give us, plus the minimum needed to run the site:</p>
            <Bullets
              items={[
                <><strong>Contact form:</strong> your name, email, optional company, and your message.</>,
                <><strong>Newsletter:</strong> your email address.</>,
                <><strong>Essential technical data:</strong> brief server logs (e.g. IP, browser) kept by our hosting provider for security and reliability.</>,
                <><strong>Local storage on your device:</strong> a small flag that remembers our data notice, and short-lived timestamps to rate-limit form submissions. These stay in your browser.</>,
              ]}
            />
            <p>
              We use <strong>no cookies</strong> and <strong>no advertising or analytics tracking</strong>,
              we do not build profiles, and we do not knowingly collect special / sensitive categories
              of data through this site.
            </p>
          </Clause>

          <Clause id="purposes" title="4. Why we use it, and our legal basis">
            <p>We process your personal data to:</p>
            <Bullets
              items={[
                <>respond to an enquiry you initiate;</>,
                <>send our newsletter, where you asked us to;</>,
                <>operate, secure, and maintain the website; and</>,
                <>comply with legal obligations.</>,
              ]}
            />
            <p>
              Depending on the applicable law, our legal basis is one or more of: your{' '}
              <strong>consent</strong>; steps taken <strong>at your request</strong>; our{' '}
              <strong>legitimate interests</strong> in responding to you and keeping the site secure;
              and <strong>legal obligation</strong>. Under the DPDP Act we rely on your consent and its
              permitted &ldquo;legitimate uses&rdquo;.
            </p>
          </Clause>

          <Clause id="consent" title="5. Consent and withdrawal">
            <p>
              Where we rely on consent, we ask for it via a clear, unticked checkbox before you submit
              a form. <strong>You can withdraw consent at any time</strong>, as easily as you gave it —
              email <a href={mail}>{COMPLIANCE.grievanceEmail}</a> or use the unsubscribe link in any
              newsletter. We then stop the relevant processing and erase the data unless we must keep
              it for a legal reason.
            </p>
          </Clause>

          <Clause id="cookies" title="6. Cookies and local storage">
            <p>
              This site sets <strong>no cookies</strong> and uses only <strong>strictly necessary</strong>{' '}
              browser storage: a flag that remembers you dismissed our data notice, and short-lived
              timestamps that rate-limit form submissions. We use <strong>no</strong> advertising,
              marketing, or analytics technologies, and our fonts are self-hosted, so loading the site
              makes no third-party request. If this ever changes, we will update this notice and obtain
              your consent first.
            </p>
          </Clause>

          <Clause id="sharing" title="7. Sharing and service providers">
            <p>We never sell or rent your personal data. We share it only as needed:</p>
            <Bullets
              items={[
                <><strong>Hosting and infrastructure</strong> providers that serve the website and retain brief technical logs.</>,
                <><strong>A form-delivery provider</strong> for contact and newsletter submissions (to be confirmed once integrated), acting as our processor under contract.</>,
                <>Professional advisers or authorities where we are legally required to disclose.</>,
              ]}
            />
          </Clause>

          <Clause id="transfers" title="8. International data transfers">
            <p>
              We are based in {COMPLIANCE.jurisdiction} and some providers may process data in other
              countries. Where personal data is transferred across borders (including out of the EEA or
              UK), we rely on appropriate safeguards such as standard contractual clauses or an
              equivalent lawful mechanism, and we comply with cross-border rules under applicable law,
              including the DPDP Act and any Government of India restrictions in force.
            </p>
          </Clause>

          <Clause id="retention" title="9. How long we keep it">
            <p>
              We keep personal data only as long as needed for the purpose, or as required by law.
              Enquiry data is kept while we are in contact and for a reasonable follow-up period;
              newsletter data until you unsubscribe; technical logs briefly. After that we erase or
              anonymise it.
            </p>
          </Clause>

          <Clause id="security" title="10. How we protect it">
            <p>
              We apply reasonable, risk-appropriate safeguards, including access controls, encryption in
              transit, and least-privilege handling. No method is perfectly secure, but in the event of
              a personal-data breach we will notify the relevant authority (such as India&apos;s Data
              Protection Board or a competent EU/UK authority) and affected individuals as the
              applicable law requires.
            </p>
          </Clause>

          <Clause id="your-rights" title="11. Your rights">
            <p>Subject to the law that applies to you, you have the right to:</p>
            <Bullets
              items={[
                <><strong>Access</strong> the personal data we hold and how we use it.</>,
                <><strong>Rectify</strong> inaccurate or incomplete data.</>,
                <><strong>Erase</strong> your data.</>,
                <><strong>Restrict or object</strong> to certain processing.</>,
                <><strong>Data portability</strong> where applicable.</>,
                <><strong>Withdraw consent</strong> at any time.</>,
                <><strong>Nominate</strong> another person to exercise your rights (DPDP Act).</>,
                <><strong>Lodge a complaint</strong> with a regulator (see below).</>,
              ]}
            />
            <p>
              To exercise any right, email <a href={mail}>{COMPLIANCE.grievanceEmail}</a>. We respond
              within {COMPLIANCE.responseDays} days (or sooner where required) and may verify your
              identity first.
            </p>
          </Clause>

          <Clause id="grievance" title="12. Grievance redressal and complaints">
            <p>
              For any concern, contact our <strong>{COMPLIANCE.grievanceOfficer}</strong> at{' '}
              <a href={mail}>{COMPLIANCE.grievanceEmail}</a>; we aim to resolve grievances within{' '}
              {COMPLIANCE.responseDays} days. If you are not satisfied, you may complain to your
              regulator: in India, the <strong>Data Protection Board of India</strong>; in the EEA, your
              local <strong>supervisory authority</strong>; in the UK, the <strong>ICO</strong>.
            </p>
          </Clause>

          <Clause id="children" title="13. Children's data">
            <p>
              This site is intended for businesses and professionals and is not directed to children.
              We do not knowingly collect data from a child below the age of digital consent in their
              jurisdiction (for example, 18 under the DPDP Act, or 13&ndash;16 under the GDPR) without
              verifiable parental or guardian consent. If you believe a child has provided us data,
              contact us and we will delete it.
            </p>
          </Clause>

          <Clause id="changes" title="14. Changes to this notice">
            <p>
              We may update this notice as our practices or the law evolve. We will revise the
              &ldquo;Effective&rdquo; date above and, for material changes affecting consent, ask for
              your consent again.
            </p>
          </Clause>

          <Clause id="contact" title="15. Contact">
            <p>
              {COMPLIANCE.legalEntity} ({BRAND.name}), {COMPLIANCE.registeredOffice}. Data protection
              queries: <a href={mail}>{COMPLIANCE.grievanceEmail}</a>.
            </p>
          </Clause>
        </div>
      </SectionWrapper>
    </>
  );
}
