import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { TickerMarquee } from "@/components/ticker-marquee";
import { HowItWorks } from "@/components/how-it-works";
import { StatsStrip } from "@/components/stats-strip";
import { FeatureStrip } from "@/components/feature-strip";
import { BottomCta } from "@/components/bottom-cta";
import { DiscordSignInButton } from "@/components/discord-sign-in-button";
import { MobileMenu } from "@/components/mobile-menu";
import { getPreviewQuotes } from "@/lib/market/get-preview-quotes";

// No auth check here anymore, this is the single highest-traffic route on the whole site,
// personalizing its CTA cost a Supabase round trip and forced full SSR on every single visit.
// A logged-in visitor who clicks "sign in" again just gets an instant, consent-free redirect back.
export default async function Home() {
  const quotes = await getPreviewQuotes();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="glass-overlay sticky top-0 z-40 px-6 py-5 flex items-center justify-between relative">
        <div className="flex items-center gap-4">
          <MobileMenu
            links={[
              { href: "/dashboard", label: "Dashboard" },
              { href: "/bot", label: "Commands" },
              { href: "/about", label: "About" },
            ]}
          />
          <Wordmark className="text-xl" />
        </div>
        <div className="flex items-center gap-5">
          {/* Dashboard is browsable without an account now, this is the only way a guest would ever discover that. */}
          <Link href="/dashboard" className="hidden sm:inline text-sm text-text-muted hover:text-text transition-colors">
            Dashboard
          </Link>
          <Link href="/bot" className="hidden sm:inline text-sm text-text-muted hover:text-text transition-colors">
            Commands
          </Link>
          <Link href="/about" className="hidden sm:inline text-sm text-text-muted hover:text-text transition-colors">
            About
          </Link>
          <DiscordSignInButton className="flex items-center gap-2 bg-discord text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-discord-hover transition-colors" />
        </div>
      </header>

      <TickerMarquee />
      <Hero quotes={quotes} />
      <HowItWorks />
      <StatsStrip />
      <FeatureStrip />
      <BottomCta />
      <Footer />
    </div>
  );
}
