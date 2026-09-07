import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import segments from './segments.json'

/** URL segment translations (path:/slug: keys) — tiny and needed
    synchronously, so every language's URLs resolve regardless of which
    catalog is loaded. */
const SEGMENTS = segments as Record<string, Record<string, string>>

export const SUPPORTED_LANGS = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'it', short: 'IT', label: 'Italiano' },
  { code: 'de', short: 'DE', label: 'Deutsch' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'es', short: 'ES', label: 'Español' },
] as const

const STORAGE_KEY = 'snaptrader-lang'

/** English is the default; persisted choice wins. */
export function getInitialLang(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGS.some((l) => l.code === saved)) return saved
  } catch {
    // localStorage unavailable — keep English
  }
  return 'en'
}

i18n.use(initReactI18next).init({
  resources: {
    // English falls back to the key itself; other catalogs load on demand
    // below so the main bundle stays small.
    en: { translation: {} },
  },
  lng: getInitialLang(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnEmptyString: false,
  // Keys are full English sentences — dots and colons are part of the text,
  // never namespace/key separators ("Apple Inc.", "R : R", …).
  keySeparator: false,
  nsSeparator: false,
})

/** Loads the catalog for `lng` on demand and re-renders once ready.
    Non-English catalogs live in their own chunks. */
async function ensureLocale(lng: string) {
  if (lng === 'en') return
  try {
    if (!i18n.hasResourceBundle(lng, 'translation')) {
      const mod = await import(`./locales/${lng}.json`)
      i18n.addResourceBundle(
        lng,
        'translation',
        (mod as { default: { translation: unknown } }).default.translation,
        true,
        true,
      )
      // Catalog arrived while the language is active — refresh the UI.
      if (i18n.language === lng) await i18n.changeLanguage(lng)
    }
  } catch {
    // Missing catalog — fall back to English keys
  }
}

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // ignore persistence errors
  }
  ensureLocale(lng)
})

// Apply the persisted/initial language to the <html> tag immediately
document.documentElement.lang = i18n.language
// Fetch the active catalog right away (no-op for English)
ensureLocale(i18n.language)

/** Splits a translated sentence into [head, tail] so the tail can carry
    special styling (gradient / accent). Handles French-style spaces before
    punctuation ("Pro ?" keeps the "?" with the word). */
export function splitStyledTail(sentence: string, tailWords = 1): [string, string] {
  const words = sentence.split(' ')
  const tail = words.splice(words.length - tailWords, tailWords)
  if (
    tail.length &&
    words.length &&
    /^[\s\p{P}\p{S}]+$/u.test(tail[tail.length - 1])
  ) {
    tail.unshift(words.pop()!)
  }
  return [words.join(' '), tail.join(' ')]
}

/** Localised URL slug for the given English slug; falls back to the slug
    itself when no translation exists (e.g. for English). */
export function localizedSlug(slug: string): string {
  return SEGMENTS[i18n.language]?.[`slug:${slug}`] ?? slug
}

/** Resolves a URL slug — written in any supported language — back to its
    English slug, so /blog/<slug> links keep working across languages. */
export function resolveLocalizedSlug(englishSlugs: string[], urlSlug: string): string | undefined {
  return englishSlugs.find((candidate) => {
    if (candidate === urlSlug) return true
    return SUPPORTED_LANGS.some(
      (lang) => SEGMENTS[lang.code]?.[`slug:${candidate}`] === urlSlug,
    )
  })
}

/** English path segment → i18n key holding its localised URL segment. */
const SEGMENT_KEYS: Record<string, string> = {
  traders: 'path:traders',
  leaderboard: 'path:leaderboard',
  contact: 'path:contact',
  'get-started': 'path:get-started',
  'privacy-policy': 'path:privacy-policy',
  'terms-conditions': 'path:terms-conditions',
  disclaimer: 'path:disclaimer',
  'cookie-policy': 'path:cookie-policy',
  'risk-disclosure': 'path:risk-disclosure',
  'ai-trading-platform': 'path:ai-trading-platform',
  'ai-trade-analyzer': 'path:ai-trade-analyzer',
  'ai-scalp-analyzer': 'path:ai-scalp-analyzer',
  'ai-swing-trading': 'path:ai-swing-trading',
  'ai-strategy-builder': 'path:ai-strategy-builder',
  'ai-pattern-detection': 'path:ai-pattern-detection',
  'strategy-backtesting': 'path:strategy-backtesting',
  'risk-calculator': 'path:risk-calculator',
  academy: 'path:academy',
  'performance-verification': 'path:performance-verification',
  'thank-you': 'path:thank-you',
  'why-choose-snaptrader-ai': 'path:why-choose-snaptrader-ai',
  blog: 'path:blog',
}

/** Translates a single path segment for the given language (English when
    unknown or untranslated). */
function localizedSegment(segment: string, lng: string): string {
  const key = SEGMENT_KEYS[segment]
  if (!key) return segment
  return SEGMENTS[lng]?.[key] ?? segment
}

/** Localised path for the current language: '/leaderboard' → '/classifica'
    in Italian. Hash-only links ('#steps') pass through unchanged. */
export function localizedPath(path: string): string {
  return path
    .split('/')
    .map((seg) => (seg.startsWith(':') ? seg : localizedSegment(seg, i18n.language)))
    .join('/')
}

/** All language variants of a path — used to register routes so every
    language's URL works regardless of the active language. */
export function pathVariants(path: string): string[] {
  return [
    ...new Set(
      SUPPORTED_LANGS.map((lang) =>
        path
          .split('/')
          .map((seg) => (seg.startsWith(':') ? seg : localizedSegment(seg, lang.code)))
          .join('/'),
      ),
    ),
  ]
}

/** Any-language pathname → English pathname (SEO lookups, analytics). */
export function toEnglishPath(pathname: string): string {
  return pathname
    .split('/')
    .map((seg) => {
      if (!seg) return seg
      const english = Object.keys(SEGMENT_KEYS).find((candidate) =>
        SUPPORTED_LANGS.some((lang) => localizedSegment(candidate, lang.code) === seg),
      )
      return english ?? seg
    })
    .join('/')
}

export default i18n
