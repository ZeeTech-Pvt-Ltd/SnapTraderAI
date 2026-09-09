import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { pathVariants, toEnglishPath } from './i18n'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

/** Route-level code splitting: import.meta.glob emits one chunk per page,
    so the initial bundle only contains the layout and the visited route. */
const pages = import.meta.glob('./pages/*Page.tsx')
const page = (name: string) =>
  lazy(() =>
    pages[`./pages/${name}.tsx`]().then((m) => ({ default: (m as Record<string, ComponentType>)[name] })),
  )

// Warm the homepage chunk right away so it downloads in parallel with the
// main bundle instead of after hydration starts (same chunk the lazy
// route will use - no duplicate fetch).
void pages['./pages/HomePage.tsx']()

const HomePage = page('HomePage')
const TradersPage = page('TradersPage')
const LeaderboardPage = page('LeaderboardPage')
const ContactPage = page('ContactPage')
const GetStartedPage = page('GetStartedPage')
const PrivacyPolicyPage = page('PrivacyPolicyPage')
const TermsConditionsPage = page('TermsConditionsPage')
const DisclaimerPage = page('DisclaimerPage')
const CookiePolicyPage = page('CookiePolicyPage')
const RiskDisclosurePage = page('RiskDisclosurePage')
const TradeAnalyzerPage = page('TradeAnalyzerPage')
const ScalpAnalyzerPage = page('ScalpAnalyzerPage')
const SwingTradingPage = page('SwingTradingPage')
const StrategyBuilderPage = page('StrategyBuilderPage')
const PatternDetectionPage = page('PatternDetectionPage')
const RiskCalculatorPage = page('RiskCalculatorPage')
const AcademyPage = page('AcademyPage')
const PerformanceVerificationPage = page('PerformanceVerificationPage')
const ThankYouPage = page('ThankYouPage')
const WhyChoosePage = page('WhyChoosePage')
const BlogPage = page('BlogPage')
const BlogPostPage = page('BlogPostPage')
const TraderDetailPage = page('TraderDetailPage')
const StrategyBacktestingPage = page('StrategyBacktestingPage')
const NotFoundPage = page('NotFoundPage')
const TradingPlatformPage = page('TradingPlatformPage')

/** Minimal fallback while a route chunk loads - matches the page backdrop. */
function PageFallback() {
  return <div className="min-h-screen bg-deep pt-[72px]" aria-hidden="true" />
}

/** Canonical URL of the site - change to the production domain if needed. */
const SITE_URL = 'https://snap-traderai.com'

const DEFAULT_SEO = {
  title: 'SnapTrader AI: Turn Any Chart Into a Clear Trading Plan',
  description:
    'Stop guessing your charts. SnapTrader AI reads any screenshot instantly, flags bullish or bearish setups and hands you a clear entry and exit plan.',
}

/** Static routes: title + meta description. Dynamic routes (/traders/:slug,
    /blog/:slug) set their own titles in their pages and are skipped. */
const SEO: Record<string, { title: string; description: string }> = {
  '/': DEFAULT_SEO,
  '/traders': {
    title: 'AI Traders | SnapTrader AI',
    description:
      'Browse 18 AI trading agents across Forex, Crypto, Stocks, Indices, Gold & Commodities and Futures - with strategy, AI model and performance details.',
  },
  '/leaderboard': {
    title: 'AI Bot Leaderboard | SnapTrader AI',
    description:
      'Live leaderboard of Snap Trader AI agents - ranked by return, win rate, risk and drawdown across global markets.',
  },
  '/contact': {
    title: 'Contact | SnapTrader AI',
    description:
      'Questions about Snap Trader AI? Reach our support team by email or live chat - we reply within 24 hours.',
  },
  '/get-started': {
    title: 'Get Started - Free | SnapTrader AI',
    description:
      'Start analysing with Snap Trader AI for free. No credit card, no deposit required - register in minutes.',
  },
  '/thank-you': {
    title: 'Thank You | SnapTrader AI',
    description: 'Your details have been received - welcome to Snap Trader AI.',
  },
  '/academy': {
    title: 'Academy | SnapTrader AI',
    description:
      'Learn to trade with AI on your side - bite-sized modules, real charts and zero jargon, from beginner to advanced.',
  },
  '/blog': {
    title: 'Blog | SnapTrader AI',
    description:
      'Risk, strategy, market structure and AI - articles written for traders who want to think clearly before risking capital.',
  },
  '/performance-verification': {
    title: 'Performance Verification | SnapTrader AI',
    description:
      'Live results you can audit yourself - every AI agent trade is recorded, timestamped and made public. No edits, no exceptions.',
  },
  '/why-choose-snaptrader-ai': {
    title: 'Why Choose SnapTrader AI | SnapTrader AI',
    description:
      'Decisions in milliseconds, AI that learns, full transparency and risk control first - see what makes SnapTrader AI different.',
  },
  '/ai-trading-platform': {
    title: 'AI Trading Platform | SnapTrader AI',
    description:
      'One platform for every market you trade - chart analysis, pattern detection, strategy testing and risk management in a single dashboard.',
  },
  '/ai-trade-analyzer': {
    title: 'AI Trade Analyzer | SnapTrader AI',
    description:
      'Grade your setup before you risk a rupee - the AI Trade Analyzer reads your chart in seconds and tells you if the trade is worth taking.',
  },
  '/ai-scalp-analyzer': {
    title: 'AI Scalp Analyzer | SnapTrader AI',
    description:
      'Read 1M & 5M setups in seconds - the AI Scalp Analyzer checks structure, momentum and volume on fast timeframes.',
  },
  '/ai-swing-trading': {
    title: 'AI Swing Trading | SnapTrader AI',
    description:
      'Multi-day setups managed by AI - scan 4-hour and daily charts, hold across sessions, and trail stops automatically.',
  },
  '/ai-strategy-builder': {
    title: 'AI Strategy Builder | SnapTrader AI',
    description:
      'Say the rule, get the system - turn plain-English trading ideas into readable, testable strategies. No code, no spreadsheets.',
  },
  '/ai-pattern-detection': {
    title: 'AI Pattern Detection | SnapTrader AI',
    description:
      'The pattern engine watches the charts so you don’t have to - formations flagged the moment they qualify, with confidence scores.',
  },
  '/strategy-backtesting': {
    title: 'Strategy Backtesting | SnapTrader AI',
    description:
      'Test before you risk capital - replay your rules across years of historical data with honest, out-of-sample verification.',
  },
  '/risk-calculator': {
    title: 'Risk Calculator | SnapTrader AI',
    description:
      'Position size, risk and reward in one click - see your risk per trade, consecutive losses to ruin and probability of ruin.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | SnapTrader AI',
    description: 'How SnapTrader AI collects, uses and protects your personal information.',
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | SnapTrader AI',
    description: 'The terms that govern your use of the SnapTrader AI website and platform.',
  },
  '/disclaimer': {
    title: 'Disclaimer | SnapTrader AI',
    description:
      'SnapTrader AI content is for informational and educational purposes only - not financial advice.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | SnapTrader AI',
    description: 'What cookies are, how we use them, and how you can manage your preferences.',
  },
  '/risk-disclosure': {
    title: 'Risk Disclosure | SnapTrader AI',
    description:
      'Trading involves substantial risk - read the full risk disclosure before using the SnapTrader AI platform.',
  },
}

/** Keeps <title> and the meta description in sync with the current route. */
function SeoManager() {
  const location = useLocation()
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  useEffect(() => {
    // Normalise the localised pathname back to English for the SEO lookup.
    const path = toEnglishPath(location.pathname.replace(/\/+$/, '') || '/')
    const seo = SEO[path]

    // Dynamic routes set their own titles; only refresh their description
    if (!seo) {
      if (path.startsWith('/traders/') || path.startsWith('/blog/')) {
        setMetaDescription(t(DEFAULT_SEO.description))
        setSocialMeta(document.title, t(DEFAULT_SEO.description), path)
      }
      return
    }

    // Titles and descriptions follow the selected language where a
    // translation exists - untranslated routes fall back to the English key.
    const title = t(seo.title)
    const description = t(seo.description)
    document.title = title
    setMetaDescription(description)
    setSocialMeta(title, description, path)
  }, [location, lang, t])

  return null
}

/** Keeps Open Graph + Twitter tags in sync with the current route. */
function setSocialMeta(title: string, description: string, path: string) {
  const url = `${SITE_URL}${path}`
  const set = (selector: string, attr: string, value: string) => {
    let meta = document.querySelector<HTMLMetaElement>(selector)
    if (!meta) {
      meta = document.createElement('meta')
      const name = selector.replace(/^meta\[name="([^"]+)"\]$/, '$1')
      if (selector.includes('name=')) meta.name = name
      else meta.setAttribute('property', name)
      document.head.appendChild(meta)
    }
    meta.setAttribute(attr, value)
  }
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', title)
  set('meta[name="twitter:description"]', 'content', description)
}

function setMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = content
}

/** Keeps the <link rel="canonical"> in sync with the current route. */
function CanonicalManager() {
  const location = useLocation()

  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    const path = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '')
    link.href = `${SITE_URL}${path}`
  }, [location])

  return null
}

/** One <Route> per language variant, so every language's URL works
    regardless of the active language. Returns a plain array - <Routes>
    only accepts Route/React.Fragment children, not wrapper components. */
function localizedRoutes(base: string, element: ReactNode) {
  return pathVariants(base).map((path) => (
    <Route key={path} path={path} element={element} />
  ))
}

/** Scrolls to top on route change, or to the hash target when present. */
function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])

  return null
}

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-deep font-sans text-ink">
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-[#04212b]"
      >
        {t('Skip to main content')}
      </a>

      <ScrollManager />
      <CanonicalManager />
      <SeoManager />
      <Navbar />

      <main id="main">
        <Suspense fallback={<PageFallback />}>
        <Routes>
          {localizedRoutes('/', <HomePage />)}
          {localizedRoutes('/traders', <TradersPage />)}
          {localizedRoutes('/traders/:slug', <TraderDetailPage />)}
          {localizedRoutes('/leaderboard', <LeaderboardPage />)}
          {localizedRoutes('/contact', <ContactPage />)}
          {localizedRoutes('/get-started', <GetStartedPage />)}
          {localizedRoutes('/privacy-policy', <PrivacyPolicyPage />)}
          {localizedRoutes('/terms-conditions', <TermsConditionsPage />)}
          {localizedRoutes('/disclaimer', <DisclaimerPage />)}
          {localizedRoutes('/cookie-policy', <CookiePolicyPage />)}
          {localizedRoutes('/risk-disclosure', <RiskDisclosurePage />)}
          {localizedRoutes('/ai-trade-analyzer', <TradeAnalyzerPage />)}
          {localizedRoutes('/ai-scalp-analyzer', <ScalpAnalyzerPage />)}
          {localizedRoutes('/ai-swing-trading', <SwingTradingPage />)}
          {localizedRoutes('/ai-strategy-builder', <StrategyBuilderPage />)}
          {localizedRoutes('/ai-pattern-detection', <PatternDetectionPage />)}
          {localizedRoutes('/strategy-backtesting', <StrategyBacktestingPage />)}
          {localizedRoutes('/ai-trading-platform', <TradingPlatformPage />)}
          {localizedRoutes('/risk-calculator', <RiskCalculatorPage />)}
          {localizedRoutes('/academy', <AcademyPage />)}
          {localizedRoutes('/performance-verification', <PerformanceVerificationPage />)}
          {localizedRoutes('/thank-you', <ThankYouPage />)}
          {localizedRoutes('/why-choose-snaptrader-ai', <WhyChoosePage />)}
          {localizedRoutes('/blog', <BlogPage />)}
          {localizedRoutes('/blog/:slug', <BlogPostPage />)}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
