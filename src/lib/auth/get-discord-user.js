import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// getSession(), not getUser(): proxy.js's getClaims() already verified this exact session's JWT
// signature on this same request, a second network round-trip to Supabase here would just be
// re-checking what the middleware already confirmed, doubling the auth cost of every page load.
export async function getDiscordUser() {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  if (!user) redirect("/login");

  const identity = user.identities?.find((i) => i.provider === "discord");
  const discordId = identity?.identity_data?.provider_id;

  if (!discordId) redirect("/login");

  return {
    discordId,
    username: identity?.identity_data?.full_name ?? identity?.identity_data?.name ?? "there",
    avatarUrl: identity?.identity_data?.avatar_url,
  };
}

// Same lookup for public pages, returns null instead of redirecting when logged out.
export async function getOptionalDiscordUser() {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) return null;

  const identity = user.identities?.find((i) => i.provider === "discord");
  const discordId = identity?.identity_data?.provider_id;
  if (!discordId) return null;

  return {
    discordId,
    username: identity?.identity_data?.full_name ?? identity?.identity_data?.name ?? "there",
  };
}
