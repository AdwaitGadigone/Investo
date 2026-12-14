"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAvailableGuilds } from "@/lib/auth/active-guild";
import { getDiscordUser } from "@/lib/auth/get-discord-user";
import { isMutationRateLimited } from "@/lib/rate-limit";

const GUILD_COOKIE = "investo_guild";

// 30 days, same rough lifetime as the Supabase session itself, re-picked on the next login either way.
const COOKIE_OPTIONS = { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 };

// Shared by the first-login server picker and the nav's server switcher, both just set which server is active.
export async function selectGuildAction(formData) {
  const { discordId } = await getDiscordUser();
  if (isMutationRateLimited(discordId)) return;
  const guildId = formData.get("guildId")?.toString();
  if (!guildId) return;

  // A Server Action can be invoked directly with a forged body, so re-check against the mutual-guild list the
  // OAuth callback already verified, instead of trusting whatever guildId the request claims.
  const availableGuilds = await getAvailableGuilds();
  if (!availableGuilds.some((g) => g.id === guildId)) return;

  const cookieStore = await cookies();
  cookieStore.set(GUILD_COOKIE, guildId, COOKIE_OPTIONS);
  redirect("/dashboard");
}
