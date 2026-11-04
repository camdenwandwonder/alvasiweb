"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { KeyRound, Loader2, Pencil, Plus, Trash2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, NativeSelect, PageHeader, StatusBadge } from "@/components/primitives";
import { generatePassword } from "@/components/user-dialogs";
import {
  createTeamMember,
  deleteTeamMember,
  setTeamPassword,
  updateTeamMember,
  type TeamMember,
} from "@/lib/team-actions";

type Result = { ok: true } | { ok: false; error: string };

/** The Alvasi team page; the page and the manual's capture mode both use it. */
export function TeamView({
  members,
  meId,
  demo = false,
}: {
  members: TeamMember[];
  meId: string;
  /** Capture mode: no server calls. */
  demo?: boolean;
}) {
  const [adding, setAdding] = useState(demo);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [password, setPassword] = useState<TeamMember | null>(null);
  const [removing, setRemoving] = useState<TeamMember | null>(null);
  const activeCount = members.filter((m) => m.status === "active").length;

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Alvasi-team"
        description="Collega's van Alvasi die het beheer mogen gebruiken. Zij zien alle bedrijven, bestellingen en instellingen."
        action={
          <Button onClick={() => setAdding(true)} data-help-id="team-toevoegen">
            <Plus className="h-4 w-4" /> Collega toevoegen
          </Button>
        }
      />

      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40 text-left text-xs font-medium tracking-wide text-muted-foreground uppercase">
              <th className="px-4 py-3">Collega</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Sinds</th>
              <th className="px-4 py-3 text-right">Acties</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {members.map((m) => (
              <tr key={m.id} data-help-id={m.id === meId ? "team-rij-ik" : "team-rij"}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <UserRound className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium">
                        {m.full_name || m.email}
                        {m.id === meId ? <span className="ml-1.5 text-xs font-normal text-muted-foreground">(jij)</span> : null}
                      </p>
                      <p className="text-xs text-muted-foreground">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {m.status === "disabled" ? (
                    <StatusBadge tone="red">Gedeactiveerd</StatusBadge>
                  ) : (
                    <StatusBadge tone="green">Actief</StatusBadge>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(m.created_at).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1" data-help-id={m.id === meId ? undefined : "team-acties"}>
                    <Button size="sm" variant="ghost" onClick={() => setEditing(m)}>
                      <Pencil className="h-4 w-4" /> Bewerken
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setPassword(m)}>
                      <KeyRound className="h-4 w-4" /> Wachtwoord
                    </Button>
                    {m.id !== meId ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-600"
                        onClick={() => setRemoving(m)}
                        disabled={m.status === "active" && activeCount <= 1}
                      >
                        <Trash2 className="h-4 w-4" /> Verwijderen
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Je kunt je eigen account niet deactiveren of verwijderen, en het laatste actieve account van het team blijft altijd bestaan.
      </p>

      {adding ? <AddDialog demo={demo} onClose={() => setAdding(false)} /> : null}
      {editing ? <EditDialog member={editing} isSelf={editing.id === meId} onClose={() => setEditing(null)} /> : null}
      {password ? <PasswordDialog member={password} onClose={() => setPassword(null)} /> : null}
      {removing ? <RemoveDialog member={removing} onClose={() => setRemoving(null)} /> : null}
    </div>
  );
}

function useSubmit(onDone: () => void) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  function submit(fn: () => Promise<Result>, done: string) {
    setError(null);
    start(async () => {
      const res = await fn();
      if (res.ok) {
        toast.success(done);
        onDone();
        router.refresh();
      } else setError(res.error);
    });
  }
  return { pending, error, submit };
}

function ErrorLine({ error }: { error: string | null }) {
  return error ? (
    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
  ) : null;
}

function AddDialog({ demo, onClose }: { demo: boolean; onClose: () => void }) {
  const { pending, error, submit } = useSubmit(onClose);
  const [pw, setPw] = useState(demo ? "Kx7mP2vQ9nRt" : "");
  return (
    <Dialog open onOpenChange={(o) => (o ? null : onClose())}>
      <DialogContent className="sm:max-w-md" data-help-id="team-formulier">
        <DialogHeader>
          <DialogTitle>Collega toevoegen</DialogTitle>
          <DialogDescription>
            De collega logt in met dit e-mailadres en wachtwoord. Geef het wachtwoord zelf door; het wordt niet gemaild.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (demo) return;
            submit(() => createTeamMember(new FormData(e.currentTarget)), "Collega toegevoegd");
          }}
        >
          <Field label="Naam">
            <Input name="full_name" placeholder="Voornaam Achternaam" defaultValue={demo ? "Sanne Visser" : ""} />
          </Field>
          <Field label="E-mailadres">
            <Input name="email" type="email" required placeholder="naam@alvasi.nl" defaultValue={demo ? "sanne@alvasi.nl" : ""} />
          </Field>
          <Field label="Wachtwoord" hint="Minimaal 8 tekens.">
            <div className="flex gap-2">
              <Input name="password" value={pw} onChange={(e) => setPw(e.target.value)} required minLength={8} />
              <Button type="button" variant="outline" onClick={() => setPw(generatePassword())}>
                Genereer
              </Button>
            </div>
          </Field>
          <ErrorLine error={error} />
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Toevoegen
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function EditDialog({ member, isSelf, onClose }: { member: TeamMember; isSelf: boolean; onClose: () => void }) {
  const { pending, error, submit } = useSubmit(onClose);
  return (
    <Dialog open onOpenChange={(o) => (o ? null : onClose())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Collega bewerken</DialogTitle>
          <DialogDescription>Een gedeactiveerde collega kan niet meer inloggen; de gegevens blijven bewaard.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit(() => updateTeamMember(member.id, new FormData(e.currentTarget)), "Gegevens opgeslagen");
          }}
        >
          <Field label="Naam">
            <Input name="full_name" defaultValue={member.full_name ?? ""} />
          </Field>
          <Field label="E-mailadres">
            <Input name="email" type="email" required defaultValue={member.email ?? ""} />
          </Field>
          <Field label="Status" hint={isSelf ? "Je eigen account kun je niet deactiveren." : undefined}>
            <NativeSelect name="status" defaultValue={member.status === "disabled" ? "disabled" : "active"} disabled={isSelf}>
              <option value="active">Actief</option>
              <option value="disabled">Gedeactiveerd</option>
            </NativeSelect>
          </Field>
          <ErrorLine error={error} />
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Opslaan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function PasswordDialog({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const { pending, error, submit } = useSubmit(onClose);
  const [pw, setPw] = useState("");
  return (
    <Dialog open onOpenChange={(o) => (o ? null : onClose())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nieuw wachtwoord voor {member.full_name || member.email}</DialogTitle>
          <DialogDescription>Geef het nieuwe wachtwoord zelf door; het wordt niet gemaild.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit(() => setTeamPassword(member.id, new FormData(e.currentTarget)), "Wachtwoord ingesteld");
          }}
        >
          <Field label="Wachtwoord" hint="Minimaal 8 tekens.">
            <div className="flex gap-2">
              <Input name="password" value={pw} onChange={(e) => setPw(e.target.value)} required minLength={8} />
              <Button type="button" variant="outline" onClick={() => setPw(generatePassword())}>
                Genereer
              </Button>
            </div>
          </Field>
          <ErrorLine error={error} />
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Instellen
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function RemoveDialog({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const { pending, error, submit } = useSubmit(onClose);
  return (
    <Dialog open onOpenChange={(o) => (o ? null : onClose())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{member.full_name || member.email} verwijderen?</DialogTitle>
          <DialogDescription>
            Het account verdwijnt en kan niet meer inloggen. Wil je de gegevens bewaren, deactiveer dan in plaats van verwijderen.
          </DialogDescription>
        </DialogHeader>
        <ErrorLine error={error} />
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Annuleren
          </Button>
          <Button variant="destructive" disabled={pending} onClick={() => submit(() => deleteTeamMember(member.id), "Collega verwijderd")}>
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Verwijderen
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
