"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser, type CurrentUser } from "@/lib/auth/user";

/**
 * The Alvasi team: superadmin accounts (no company, is_superadmin = true).
 * Only a superadmin may manage them; nobody can lock themselves out, and the
 * last active superadmin can never be deactivated or removed.
 */
type Result = { ok: true } | { ok: false; error: string };

const MIN_PASSWORD = 8;
const BAN_FOREVER = "876000h";

export type TeamMember = {
  id: string;
  full_name: string | null;
  email: string | null;
  status: "active" | "disabled" | "invited";
  created_at: string;
};

async function gate(): Promise<CurrentUser | null> {
  const user = await getCurrentUser();
  return user?.isSuperadmin ? user : null;
}

function text(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

async function loadMember(userId: string): Promise<TeamMember | null> {
  const { data } = await createAdminClient()
    .from("profiles")
    .select("id, full_name, email, status, created_at, is_superadmin")
    .eq("id", userId)
    .maybeSingle();
  if (!data || !data.is_superadmin) return null;
  return data as unknown as TeamMember;
}

async function activeOthers(exceptId: string): Promise<number> {
  const { count } = await createAdminClient()
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("is_superadmin", true)
    .eq("status", "active")
    .neq("id", exceptId);
  return count ?? 0;
}

async function log(actor: CurrentUser, targetId: string, action: string, summary: string) {
  try {
    await createAdminClient().from("audit_log").insert({
      company_id: null,
      actor_id: actor.id,
      actor_name: actor.fullName ?? actor.email ?? null,
      target_type: "user",
      target_id: targetId,
      action,
      summary,
    });
  } catch {
    /* de geschiedenis mag het werk nooit tegenhouden */
  }
}

export async function listTeam(): Promise<TeamMember[]> {
  if (!(await gate())) return [];
  const { data } = await createAdminClient()
    .from("profiles")
    .select("id, full_name, email, status, created_at")
    .eq("is_superadmin", true)
    .order("full_name");
  return (data ?? []) as unknown as TeamMember[];
}

export async function createTeamMember(fd: FormData): Promise<Result> {
  const actor = await gate();
  if (!actor) return { ok: false, error: "Geen toegang" };
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const fullName = text(fd, "full_name") || null;
  if (!email || !email.includes("@")) return { ok: false, error: "Vul een geldig e-mailadres in." };
  if (password.length < MIN_PASSWORD)
    return { ok: false, error: `Het wachtwoord moet minimaal ${MIN_PASSWORD} tekens hebben.` };

  const admin = createAdminClient();
  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error || !created.user)
    return {
      ok: false,
      error: error?.message.includes("already")
        ? "Er bestaat al een account met dit e-mailadres."
        : (error?.message ?? "Aanmaken mislukt."),
    };
  const { error: pErr } = await admin.from("profiles").insert({
    id: created.user.id,
    company_id: null,
    role_id: null,
    full_name: fullName,
    email,
    status: "active",
    is_superadmin: true,
  });
  if (pErr) {
    await admin.auth.admin.deleteUser(created.user.id);
    return { ok: false, error: pErr.message };
  }
  await log(actor, created.user.id, "aangemaakt", `${fullName ?? email} toegevoegd aan het Alvasi-team.`);
  revalidatePath("/admin/team");
  return { ok: true };
}

export async function updateTeamMember(userId: string, fd: FormData): Promise<Result> {
  const actor = await gate();
  if (!actor) return { ok: false, error: "Geen toegang" };
  const target = await loadMember(userId);
  if (!target) return { ok: false, error: "Collega niet gevonden." };
  const fullName = text(fd, "full_name") || null;
  const email = text(fd, "email").toLowerCase();
  const status = text(fd, "status") === "disabled" ? "disabled" : "active";
  if (!email || !email.includes("@")) return { ok: false, error: "Vul een geldig e-mailadres in." };
  if (status === "disabled") {
    if (actor.id === userId) return { ok: false, error: "Je kunt je eigen account niet deactiveren." };
    if ((await activeOthers(userId)) === 0)
      return { ok: false, error: "Dit is het laatste actieve account van het Alvasi-team; dat kan niet worden gedeactiveerd." };
  }

  const admin = createAdminClient();
  const { error: authErr } = await admin.auth.admin.updateUserById(userId, {
    ...(email !== target.email ? { email, email_confirm: true } : {}),
    ban_duration: status === "disabled" ? BAN_FOREVER : "none",
    user_metadata: { full_name: fullName },
  });
  if (authErr)
    return {
      ok: false,
      error: authErr.message.includes("already") ? "Dit e-mailadres is al in gebruik." : authErr.message,
    };
  const { error } = await admin
    .from("profiles")
    .update({ full_name: fullName, email, status })
    .eq("id", userId);
  if (error) return { ok: false, error: error.message };
  await log(
    actor,
    userId,
    "bewerkt",
    `Gegevens van ${fullName ?? email} bijgewerkt${status === "disabled" ? " (gedeactiveerd)" : ""}.`,
  );
  revalidatePath("/admin/team");
  return { ok: true };
}

export async function setTeamPassword(userId: string, fd: FormData): Promise<Result> {
  const actor = await gate();
  if (!actor) return { ok: false, error: "Geen toegang" };
  const target = await loadMember(userId);
  if (!target) return { ok: false, error: "Collega niet gevonden." };
  const password = String(fd.get("password") ?? "");
  if (password.length < MIN_PASSWORD)
    return { ok: false, error: `Het wachtwoord moet minimaal ${MIN_PASSWORD} tekens hebben.` };
  const { error } = await createAdminClient().auth.admin.updateUserById(userId, { password });
  if (error) return { ok: false, error: error.message };
  await log(actor, userId, "wachtwoord", `Nieuw wachtwoord ingesteld voor ${target.email ?? "collega"}.`);
  return { ok: true };
}

export async function deleteTeamMember(userId: string): Promise<Result> {
  const actor = await gate();
  if (!actor) return { ok: false, error: "Geen toegang" };
  const target = await loadMember(userId);
  if (!target) return { ok: false, error: "Collega niet gevonden." };
  if (actor.id === userId) return { ok: false, error: "Je kunt je eigen account niet verwijderen." };
  if (target.status === "active" && (await activeOthers(userId)) === 0)
    return { ok: false, error: "Dit is het laatste actieve account van het Alvasi-team; dat kan niet worden verwijderd." };
  const { error } = await createAdminClient().auth.admin.deleteUser(userId);
  if (error) return { ok: false, error: error.message };
  await log(actor, userId, "verwijderd", `${target.full_name ?? target.email ?? "Collega"} verwijderd uit het Alvasi-team.`);
  revalidatePath("/admin/team");
  return { ok: true };
}
