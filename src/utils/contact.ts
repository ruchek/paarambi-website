/**
 * Contact form submission — STUB.
 *
 * The real integration (endpoint / email service / CRM) will be provided later.
 * This is the single place to wire it in: replace the simulated delay below with
 * the actual request and return success/failure accordingly. The Contact page
 * already handles validation, consent, anti-abuse, loading, and success states
 * around this call.
 */

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ContactResult {
  ok: boolean;
  error?: string;
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactResult> {
  // TODO(integration): POST `payload` to the real endpoint and map the response.
  // e.g. const res = await fetch(import.meta.env.VITE_CONTACT_ENDPOINT, { method: 'POST', ... });
  void payload;
  await new Promise((resolve) => window.setTimeout(resolve, 700));
  return { ok: true };
}
