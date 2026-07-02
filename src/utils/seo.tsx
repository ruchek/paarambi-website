import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Paarambi AI';
export const SITE_URL = 'https://paarambi.ai';
const DEFAULT_DESC =
  'Paarambi AI is an applied-AI studio in Pune, India and a turnkey technology partner delivering generative AI and LLM applications, machine learning, data engineering, and intelligent automation — end to end.';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/** Site-wide keywords merged into every page (location + partner intent + services). */
const SITE_KEYWORDS = [
  'Paarambi AI',
  'AI company Pune',
  'applied AI studio',
  'generative AI',
  'LLM development',
  'machine learning',
  'data engineering',
  'intelligent automation',
  'technology partner Pune',
  'India',
];

export interface SeoProps {
  title: string;
  description?: string;
  noindex?: boolean;
  path?: string;
  image?: string;
  keywords?: string[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/** Per-page <title>, meta, canonical, Open Graph / Twitter, and JSON-LD. */
export function Seo({
  title,
  description = DEFAULT_DESC,
  noindex = false,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  keywords,
  jsonLd,
}: SeoProps) {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const canonical = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const allKeywords = [...new Set([...(keywords ?? []), ...SITE_KEYWORDS])];

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {allKeywords.length > 0 && <meta name="keywords" content={allKeywords.join(', ')} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}
