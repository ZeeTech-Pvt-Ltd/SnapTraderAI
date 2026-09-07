import { Hero } from '../components/Hero'
import { TickerTape } from '../components/TickerTape'
import { TrustStrip } from '../components/sections/TrustStrip'
import { AgentsBoard } from '../components/sections/AgentsBoard'
import { HowItWorks } from '../components/sections/HowItWorks'
import { Tools } from '../components/sections/Tools'
import { MarketTicker } from '../components/sections/MarketTicker'
import { Features } from '../components/sections/Features'
import { MidPageCta } from '../components/sections/MidPageCta'
import { CanCannot } from '../components/sections/CanCannot'
import { DataTransparency } from '../components/sections/DataTransparency'
import { Stats } from '../components/sections/Stats'
import { Testimonials } from '../components/sections/Testimonials'
import { Faq } from '../components/sections/Faq'
import { CtaBanner } from '../components/sections/CtaBanner'
import { LazySection } from '../components/ui/LazySection'

/** Homepage journey: promise → how it works → tools → live proof
    (leaderboard) → markets → why us → mid-page CTA → objections →
    trust → stats → social proof → FAQ → closing CTA.
    Sections below the hero mount lazily so first paint and hydration
    only pay for what the visitor can actually see. */
export function HomePage() {
  return (
    <>
      <Hero />
      <LazySection><TrustStrip /></LazySection>
      <LazySection><TickerTape /></LazySection>
      <LazySection id="agents"><AgentsBoard /></LazySection>
      <LazySection id="how-it-works"><HowItWorks /></LazySection>
      <LazySection id="tools"><Tools /></LazySection>
      <LazySection id="markets"><MarketTicker /></LazySection>
      <LazySection id="why-snap"><Features /></LazySection>
      <LazySection><MidPageCta /></LazySection>
      <LazySection><CanCannot /></LazySection>
      <LazySection><DataTransparency /></LazySection>
      <LazySection><Stats /></LazySection>
      <LazySection><Testimonials /></LazySection>
      <LazySection id="faq"><Faq /></LazySection>
      <LazySection id="get-started"><CtaBanner /></LazySection>
    </>
  )
}
