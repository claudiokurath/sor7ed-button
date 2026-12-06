/** Owner-supplied preview pack. Unknown/new content keeps its synced Notion cover. */
const PREVIEW_SLUGS = new Set([
  'adhd-admin-overwhelm-paperwork',
  'adhd-forget-to-text-back',
  'adhd-forgotten-bills-late-fees',
  'adhd-phone-addiction-scrolling-loop',
  'adhd-tax-calculator',
  'brain-dump-sorter',
  'decision-fatigue-brain-quits',
  'decision-paralysis-solver',
  'financial-avoidance-trauma-response',
  'food-texture-aversion-social',
  'late-adhd-diagnosis-what-next',
  'masking-in-intimacy-cost',
  'medical-trauma-healthcare-avoidance',
  'organise-digital-files-adhd',
  'people-pleasing-fear-not-kindness',
  'relapse-recovery-spiral',
  'stimulant-rebound-crash',
  'success-as-trigger',
  'therapy-makes-you-worse-temporarily',
])

export function contentPreviewImage(slug: string): string | undefined {
  return PREVIEW_SLUGS.has(slug) ? `/images/content-previews/small/preview-${slug}.jpg` : undefined
}
