export type AcquisitionChannel =
  | "instagram"
  | "tiktok"
  | "x"
  | "organic_search"
  | "pdf_referral";

export type CampaignParams = {
  channel: AcquisitionChannel;
  campaign: string;
  content?: string;
  term?: string;
};

export const CHANNEL_UTM_DEFAULTS: Record<
  AcquisitionChannel,
  { utm_source: string; utm_medium: string }
> = {
  instagram: { utm_source: "instagram", utm_medium: "social" },
  tiktok: { utm_source: "tiktok", utm_medium: "short_video" },
  x: { utm_source: "x", utm_medium: "social" },
  organic_search: { utm_source: "google", utm_medium: "organic" },
  pdf_referral: { utm_source: "outklas_pdf", utm_medium: "lead_magnet" },
};

/**
 * Builds canonical Outklas destination URLs with deterministic UTM campaign parameters.
 * Always uses apex origin `https://outklas.com` (never www).
 */
export function buildCampaignUrl(
  path: "/kelime" | "/teshis" | "/giris" | "/fiyat" | string,
  params: CampaignParams,
  origin: string = "https://outklas.com",
): string {
  const cleanOrigin = origin.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${cleanOrigin}${cleanPath}`);
  const defaults = CHANNEL_UTM_DEFAULTS[params.channel];
  url.searchParams.set("utm_source", defaults.utm_source);
  url.searchParams.set("utm_medium", defaults.utm_medium);
  url.searchParams.set("utm_campaign", params.campaign);
  if (params.content) url.searchParams.set("utm_content", params.content);
  if (params.term) url.searchParams.set("utm_term", params.term);
  return url.toString();
}

/**
 * Funnel measurement contract compatible with existing `src/lib/analytics.ts` (`window.gtag`).
 * Does not introduce any external CRM, email automation, or checkout changes.
 */
export const LEXICON_FUNNEL_EVENTS = [
  {
    event: "pdf_download",
    description: "User downloads an Outklas vocabulary lead-magnet PDF",
    requiredParams: ["collection_id", "collection_version", "utm_source", "utm_campaign"],
  },
  {
    event: "sign_up",
    description: "Existing Outklas account creation event attributed via landing UTM params",
    requiredParams: ["method", "utm_source", "utm_campaign"],
  },
  {
    event: "wordlab_activate",
    description: "Signed-in learner completes first WordLab contextual exercise after landing from PDF/social",
    requiredParams: ["collection_id", "entry_surface", "utm_source"],
  },
  {
    event: "diagnostic_start",
    description: "Existing Outklas diagnostic test start event triggered from vocabulary guide CTA",
    requiredParams: ["utm_source", "utm_campaign"],
  },
  {
    event: "diagnostic_complete",
    description: "Existing Outklas diagnostic completion event",
    requiredParams: ["utm_source", "utm_campaign"],
  },
] as const;
