import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { SignOutButton } from "@/components/sign-out-button";
import { DiscordSignInButton } from "@/components/discord-sign-in-button";
import { MobileMenu } from "@/components/mobile-menu";
import { ServerSwitcher } from "@/components/server-switcher";
import { getAvailableGuilds, peekActiveGuildId } from "@/lib/auth/active-guild";
import { getOptionalDiscordUser } from "@/lib/auth/get-discord-user";

// Invite lives on the Bot page itself now (top-right button), not as a separate nav link.
const LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/alerts", label: "Alerts" },
  { href: "/news", label: "News" },
  { href: "/bot", label: "Bot" },
];

// static=true skips every cookie/Supabase read, for pages like /about and /privacy that have no
// personalized state of their own, pulling those reads into them was forcing a pure marketing page
// into full per-request SSR for a nav button, instead of letting it serve as a cached static page.
// A logged-in visitor there just sees a generic "Dashboard" link, same destination either way.
export async function AppNav({ static: isStatic = false } = {}) {
  const [guilds, activeGuildId, user] = isStatic
    ? [[], null, null]
    : await Promise.all([getAvailableGuilds(), peekActiveGuildId(), getOptionalDiscordUser()]);

  return (
    <header className="glass-overlay sticky top-0 z-40 px-6 py-5 flex items-center justify-between relative">
      <div className="flex items-center gap-4 sm:gap-10">
        <MobileMenu links={LINKS} />
        <Link href="/">
          <Wordmark className="text-xl" />
        </Link>
        <nav className="hidden sm:flex items-center gap-6">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        {/* Only shows up once someone's actually in more than one server with the bot in it. */}
        {guilds.length > 1 && (
          <ServerSwitcher guilds={guilds} activeGuildId={activeGuildId} className="hidden sm:block" />
        )}
        {/* Static mode never knows the real auth state (that's the whole point), one link that works
            either way: a signed-in visitor lands on their dashboard, a guest lands on its sign-in prompt. */}
        {isStatic ? (
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-discord text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-discord-hover transition-colors"
          >
            Dashboard
          </Link>
        ) : user ? (
          <SignOutButton className="border border-border px-4 py-2 text-sm font-medium rounded-full hover:border-discord hover:text-discord transition-colors" />
        ) : (
          <DiscordSignInButton className="flex items-center gap-2 bg-discord text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-discord-hover transition-colors" />
        )}
      </div>
    </header>
  );
}
