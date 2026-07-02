import type { ReactNode } from 'react';
import { Seo } from '@/utils/seo';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Chip } from '@/components/Chip';
import { BRAND, COMPLIANCE } from '@/constants/nav';

function Clause({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="mb-4 font-display text-headline-md font-bold text-on-surface">
        {title}
      </h2>
      <div className="space-y-4 text-body-md text-on-surface-variant [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline">
        {children}
      </div>
    </section>
  );
}

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service"
        path="/terms"
        description={`The terms governing your use of the ${BRAND.name} website.`}
      />

      <SectionWrapper tone="low" className="pt-28">
        <div className="max-w-3xl">
          <Chip dot tone="primary" variant="soft" className="mb-6">
            Legal
          </Chip>
          <h1 className="mb-4 font-display text-display-lg font-bold text-on-surface">Terms of Service</h1>
          <p className="text-body-lg text-on-surface-variant">
            These terms govern your use of the {BRAND.name} website. By using the site you agree to them.
          </p>
          <p className="mt-4 font-display text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
            Effective {COMPLIANCE.effectiveDate}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="base">
        <div className="max-w-3xl space-y-12">
          <Clause id="use" title="1. Use of this site">
            <p>
              This site is provided for general information about {COMPLIANCE.legalEntity} ({BRAND.name})
              and its services. You agree to use it lawfully and not to disrupt, probe, or misuse it.
            </p>
          </Clause>
          <Clause id="ip" title="2. Intellectual property">
            <p>
              The content, design, and marks on this site are owned by {COMPLIANCE.legalEntity} or its
              licensors and are protected by law. You may not reproduce or redistribute them without
              permission, except as allowed by applicable law.
            </p>
          </Clause>
          <Clause id="privacy" title="3. Privacy">
            <p>
              Our handling of personal data is described in our <a href="/privacy">Privacy Policy</a>,
              which forms part of these terms.
            </p>
          </Clause>
          <Clause id="warranty" title="4. No warranty">
            <p>
              The site is provided &ldquo;as is&rdquo; without warranties of any kind. We do not
              guarantee it will be uninterrupted, error-free, or fit for a particular purpose.
            </p>
          </Clause>
          <Clause id="liability" title="5. Limitation of liability">
            <p>
              To the extent permitted by law, {COMPLIANCE.legalEntity} is not liable for any indirect or
              consequential loss arising from your use of this site.
            </p>
          </Clause>
          <Clause id="law" title="6. Governing law">
            <p>
              These terms are governed by the laws of India, and the courts at{' '}
              {COMPLIANCE.governingLawCity} have exclusive jurisdiction, subject to applicable law.
            </p>
          </Clause>
          <Clause id="contact" title="7. Contact">
            <p>
              Questions about these terms: <a href={`mailto:${COMPLIANCE.privacyEmail}`}>{COMPLIANCE.privacyEmail}</a>.
            </p>
          </Clause>
        </div>
      </SectionWrapper>
    </>
  );
}
