# Outklas Lexicon & Lead Magnet — Marketing Integration Plan

Reuses existing Outklas analytics (`src/lib/analytics.ts`, GA4 `window.gtag` gated to `outklas.com`) and authentication (`/giris`) without introducing any new CRM, email marketing platform, or checkout changes.

## 1. Canonical Destination & UTM Conventions

All links use the apex origin `https://outklas.com` (never `www.outklas.com`) generated deterministically by `buildCampaignUrl()` in `src/modules/lexicon/marketing.ts`.

| Channel | `utm_source` | `utm_medium` | Example Destination URL |
| --- | --- | --- | --- |
| Instagram | `instagram` | `social` | `https://outklas.com/kelime?utm_source=instagram&utm_medium=social&utm_campaign=essential-100&utm_content=reel_cta` |
| TikTok | `tiktok` | `short_video` | `https://outklas.com/kelime?utm_source=tiktok&utm_medium=short_video&utm_campaign=confusable-words&utm_content=bio_link` |
| X (Twitter) | `x` | `social` | `https://outklas.com/kelime?utm_source=x&utm_medium=social&utm_campaign=essential-100&utm_content=thread_footer` |
| Organic Search | `google` | `organic` | `https://outklas.com/kelime?utm_source=google&utm_medium=organic&utm_campaign=yds-kelime-rehberi` |
| PDF Referrals (Links + QR) | `outklas_pdf` | `lead_magnet` | `https://outklas.com/kelime?utm_source=outklas_pdf&utm_medium=lead_magnet&utm_campaign=essential-100&utm_content=guide_cta` |
| PDF → Diagnostic CTA | `outklas_pdf` | `lead_magnet` | `https://outklas.com/teshis?utm_source=outklas_pdf&utm_medium=lead_magnet&utm_campaign=essential-100&utm_content=pdf_diagnostic_cta` |

## 2. Measurable Funnel Events

Aligned with existing `AnalyticsEventName` in `src/lib/analytics.ts`:

1. **`pdf_download`** *(proposed addition to `AnalyticsEventName` when public download route launches)*
   - Params: `collection_id`, `collection_version`, `utm_source`, `utm_campaign`
2. **`sign_up`** *(existing event)*
   - Triggered on account creation at `/giris`, attributed via GA4 session UTM parameters.
3. **`wordlab_activate`** *(proposed addition when WordLab is enabled in production)*
   - Triggered when a signed-in learner completes their first WordLab exercise (`collection_id`, `entry_surface`, `utm_source`).
4. **`diagnostic_start` & `diagnostic_complete`** *(existing events)*
   - Triggered when a PDF reader scans the back-page diagnostic QR code (`/teshis`) and starts/completes the 15-minute diagnostic test.

## 3. Operational Boundaries

- No new CRM or third-party email automation service.
- No changes to Sprint/Kamp pricing or iyzico checkout flows.
- Public PDFs remain ungated or lightly attributed via existing `/giris` auth flow when saving progress in WordLab.
