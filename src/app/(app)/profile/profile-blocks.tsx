"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { Check, ClipboardList, KeyRound, Loader2, LogOut, PlusCircle, Ruler, ShieldCheck, Store } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/primitives";
import { RequestBudgetDialog } from "@/components/request-budget-dialog";
import { cn } from "@/lib/utils";
import { formatAmount, PERIOD_LABEL, type Display, type OrderingSettings, type Period } from "@/lib/ordering";
import type { PersonAllowance } from "@/lib/allowance";
import { changeMyPassword, setMySize, signOutEverywhere, updatePersonal } from "./actions";

export type ProfileSizeSet = {
  id: string;
  name: string;
  values: { value: string; label: string }[];
  chart: { columns: string[]; rows: { size: string; values: string[] }[]; note: string | null } | null;
};

/** Size buttons per size system; a click saves straight away. */
export function SizesBlock({
  sets,
  initial,
}: {
  sets: ProfileSizeSet[];
  initial: Record<string, string>;
}) {
  const [sizes, setSizes] = useState<Record<string, string>>(initial);
  const [saved, setSaved] = useState<string | null>(null);
  const [chartFor, setChartFor] = useState<ProfileSizeSet | null>(null);
  const [, start] = useTransition();

  function pick(set: ProfileSizeSet, value: string) {
    const prev = sizes[set.id] ?? null;
    const next = prev === value ? null : value;
    setSizes((s) => {
      const copy = { ...s };
      if (next) copy[set.id] = next;
      else delete copy[set.id];
      return copy;
    });
    setSaved(null);
    start(async () => {
      const res = await setMySize(set.id, next);
      if (res.ok) setSaved(set.id);
      else {
        toast.error(res.error);
        setSizes((s) => {
          const copy = { ...s };
          if (prev) copy[set.id] = prev;
          else delete copy[set.id];
          return copy;
        });
      }
    });
  }

  if (!sets.length)
    return <p className="text-sm text-muted-foreground">Er zijn nog geen maatsystemen ingesteld.</p>;

  return (
    <div className="space-y-5">
      {sets.map((set) => (
        <div key={set.id}>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium">
              {set.name}
              {saved === set.id ? (
                <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-green-700">
                  <Check className="h-3.5 w-3.5" /> Opgeslagen
                </span>
              ) : null}
            </p>
            {set.chart ? (
              <button
                type="button"
                data-help-id="profiel-maattabel"
                onClick={() => setChartFor(set)}
                className="inline-flex items-center gap-1 text-sm text-[var(--brand)] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" /> Maattabel bekijken
              </button>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={set.name}>
            {set.values.map((v) => {
              const on = sizes[set.id] === v.value;
              return (
                <button
                  key={v.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(set, v.value)}
                  className={cn(
                    "min-w-12 rounded-lg border px-3 py-2 text-sm font-medium transition",
                    on ? "border-foreground bg-foreground text-background" : "hover:border-foreground/50",
                  )}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {chartFor?.chart ? (
        <Dialog open onOpenChange={(o) => (o ? null : setChartFor(null))}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Maattabel {chartFor.name}</DialogTitle>
              <DialogDescription>Meet over je kleding heen of vergelijk met een kledingstuk dat goed past.</DialogDescription>
            </DialogHeader>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/60 text-left text-xs text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Maat</th>
                    {chartFor.chart.columns.map((c) => (
                      <th key={c} className="px-3 py-2 font-medium">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {chartFor.chart.rows.map((r) => {
                    const mine = chartFor.values.find((v) => v.value === sizes[chartFor.id]);
                    const highlight = mine && (mine.label === r.size || mine.value === r.size);
                    return (
                      <tr key={r.size} className={cn(highlight && "bg-[var(--brand)]/10 font-medium")}>
                        <td className="px-3 py-1.5">{r.size}</td>
                        {r.values.map((v, i) => (
                          <td key={i} className="px-3 py-1.5">
                            {v}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {chartFor.chart.note ? <p className="text-xs text-muted-foreground">{chartFor.chart.note}</p> : null}
          </DialogContent>
        </Dialog>
      ) : null}
    </div>
  );
}

/** One personal detail with an inline "Wijzig". */
export function PersonalRow({
  label,
  field,
  value,
  placeholder,
  inputMode,
}: {
  label: string;
  field: "full_name" | "phone";
  value: string | null;
  placeholder: string;
  inputMode?: "tel" | "text";
}) {
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(value ?? "");
  const [draft, setDraft] = useState(value ?? "");
  const [pending, start] = useTransition();

  function save(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const res = await updatePersonal(field, draft);
      if (res.ok) {
        setCurrent(draft.trim());
        setEditing(false);
        toast.success(`${label} opgeslagen`);
      } else toast.error(res.error);
    });
  }

  return (
    <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
      <dt className="w-40 shrink-0 text-sm text-muted-foreground">{label}</dt>
      {editing ? (
        <form onSubmit={save} className="flex flex-1 flex-wrap items-center gap-2">
          <Input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={placeholder}
            inputMode={inputMode}
            aria-label={label}
            className="h-9 max-w-xs"
          />
          <Button type="submit" size="sm" disabled={pending}>
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {label} opslaan
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setDraft(current);
              setEditing(false);
            }}
          >
            Annuleren
          </Button>
        </form>
      ) : (
        <>
          <dd className={cn("flex-1 text-sm", !current && "text-muted-foreground")}>{current || "Niet ingevuld"}</dd>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="self-start text-sm font-medium text-[var(--brand)] hover:underline sm:self-auto"
          >
            {current ? "Wijzig" : "Toevoegen"}
            <span className="sr-only"> {label.toLowerCase()}</span>
          </button>
        </>
      )}
    </div>
  );
}

export function RequestBudgetButton({ unit }: { unit: "euro" | "credits" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" data-help-id="profiel-budget-aanvragen" onClick={() => setOpen(true)}>
        <PlusCircle className="h-4 w-4" /> Meer budget aanvragen
      </Button>
      {open ? <RequestBudgetDialog unit={unit} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

export function PasswordButton() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function reset() {
    setCurrent("");
    setNext("");
    setRepeat("");
    setError(null);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next.length < 8) return setError("Het nieuwe wachtwoord moet minimaal 8 tekens hebben.");
    if (next !== repeat) return setError("De nieuwe wachtwoorden zijn niet gelijk.");
    setError(null);
    start(async () => {
      const res = await changeMyPassword(current, next);
      if (res.ok) {
        toast.success("Wachtwoord gewijzigd");
        reset();
        setOpen(false);
      } else setError(res.error);
    });
  }

  return (
    <>
      <Button variant="outline" data-help-id="profiel-wachtwoord" onClick={() => setOpen(true)}>
        <KeyRound className="h-4 w-4" /> Wachtwoord wijzigen
      </Button>
      {open ? (
        <Dialog
          open
          onOpenChange={(o) => {
            if (!o) {
              reset();
              setOpen(false);
            }
          }}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Wachtwoord wijzigen</DialogTitle>
              <DialogDescription>Ter controle vragen we eerst je huidige wachtwoord.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-3">
              <Field label="Huidig wachtwoord" htmlFor="pw-current">
                <Input
                  id="pw-current"
                  type="password"
                  autoComplete="current-password"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  required
                />
              </Field>
              <Field label="Nieuw wachtwoord" htmlFor="pw-new" hint="Minimaal 8 tekens.">
                <Input
                  id="pw-new"
                  type="password"
                  autoComplete="new-password"
                  value={next}
                  onChange={(e) => setNext(e.target.value)}
                  required
                />
              </Field>
              <Field label="Herhaal nieuw wachtwoord" htmlFor="pw-repeat">
                <Input
                  id="pw-repeat"
                  type="password"
                  autoComplete="new-password"
                  value={repeat}
                  onChange={(e) => setRepeat(e.target.value)}
                  required
                />
              </Field>
              {error ? (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                  {error}
                </p>
              ) : null}
              <DialogFooter>
                <Button type="submit" disabled={pending}>
                  {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Wachtwoord opslaan
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  );
}

export function SignOutEverywhereButton() {
  const [pending, start] = useTransition();
  return (
    <Button
      data-help-id="profiel-overal-uitloggen"
      variant="outline"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Je wordt op al je apparaten uitgelogd, ook hier. Doorgaan?")) return;
        start(async () => {
          await signOutEverywhere();
        });
      }}
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
      Overal uitloggen
    </Button>
  );
}

const PERIOD_SHORT: Record<string, string> = {
  monthly: "deze maand",
  quarterly: "dit kwartaal",
  yearly: "dit jaar",
  once: "in totaal",
};

/** One titled card on the profile page; also used by the manual's capture mode. */
export function Block({
  id,
  title,
  description,
  helpId,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  helpId?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-help-id={helpId} className="scroll-mt-20 rounded-xl border bg-card p-5">
      <h2 className="text-base font-semibold">{title}</h2>
      {description ? <p className="mt-0.5 mb-4 text-sm text-muted-foreground">{description}</p> : <div className="mb-3" />}
      {children}
    </section>
  );
}

/** Read-only summary of budget, maxima, approval and rights. */
export function BudgetBlock({
  settings,
  allowance,
  display,
  approvers,
  roleName,
  summary,
  granted,
  productNames,
  canRequest,
  canOrderForOthers,
}: {
  settings: OrderingSettings;
  allowance: PersonAllowance;
  display: Display;
  approvers: string[];
  roleName: string | null;
  summary: string;
  granted: { key: string; label: string }[];
  productNames: Record<string, string>;
  canRequest: boolean;
  canOrderForOthers: boolean;
}) {
  const budget = allowance.budget;
  const capIds = Object.keys(allowance.caps);
  const pct = budget && budget.total > 0 ? Math.min(1, Math.max(0, budget.remaining / budget.total)) : 0;
  const hidden = display === "hidden";
  const unit = settings.payment === "credits" ? "credits" : "euro";

  return (
    <Block id="budget" helpId="profiel-budget" title="Mijn budget en rechten" description="Wat je mag bestellen en wie meekijkt.">
      <div className="space-y-5">
        {budget ? (
          <div>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-medium">
                {settings.payment === "credits" ? "Credits" : "Budget"}{" "}
                {(PERIOD_LABEL[budget.period as Period] ?? "").toLowerCase()}
              </p>
              {hidden ? (
                <p className="text-sm text-muted-foreground">
                  {budget.remaining > 0 ? "Je hebt nog ruimte in je budget" : "Je budget is op"}
                </p>
              ) : (
                <p className="text-sm">
                  <span className="font-semibold">{formatAmount(Math.max(0, budget.remaining), settings.payment)}</span>
                  <span className="text-muted-foreground"> van {formatAmount(budget.total, settings.payment)} over</span>
                </p>
              )}
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div
                className={cn("h-full rounded-full", pct <= 0.15 ? "bg-amber-500" : "bg-[var(--brand)]")}
                style={{ width: `${Math.round(pct * 100)}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {budget.resetsAt
                ? `Vernieuwt op ${new Date(budget.resetsAt).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}.`
                : "Eenmalig budget."}
              {!hidden && budget.extra > 0 ? ` Inclusief ${formatAmount(budget.extra, settings.payment)} extra budget.` : ""}
            </p>
          </div>
        ) : settings.payment !== "none" ? (
          <p className="text-sm text-muted-foreground">Er is voor jou geen budget ingesteld.</p>
        ) : (
          <p className="text-sm text-muted-foreground">Je bestelt zonder budget.</p>
        )}

        {capIds.length ? (
          <div data-help-id="profiel-maxima">
            <p className="mb-1.5 text-sm font-medium">Maximum per product</p>
            <ul className="grid gap-1 text-sm sm:grid-cols-2">
              {capIds.map((id) => {
                const c = allowance.caps[id]!;
                return (
                  <li key={id} className="flex justify-between gap-3 rounded-md bg-muted/40 px-3 py-1.5">
                    <span className="truncate">{productNames[id] ?? "Product"}</span>
                    <span className={cn("shrink-0", c.remaining <= 0 ? "text-amber-700" : "text-muted-foreground")}>
                      nog {Math.max(0, c.remaining)} van {c.max} {PERIOD_SHORT[c.period] ?? ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-sm font-medium">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" /> Goedkeuring
            </p>
            <p className="text-sm text-muted-foreground">
              {approvers.length
                ? `Aanvragen worden beoordeeld door ${approvers.join(", ")}.`
                : "Er is nog niemand die aanvragen kan goedkeuren."}
            </p>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium">Wat je functie{roleName ? ` (${roleName})` : ""} mag</p>
            <p className="mb-1 text-sm text-muted-foreground">{summary}</p>
            <ul className="space-y-0.5 text-sm">
              {granted.map((g) => (
                <li key={g.key} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" /> {g.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {canOrderForOthers ? (
          <p className="text-sm">
            Je mag bestellen namens medewerkers — kies dat in de{" "}
            <Link href="/products" className="font-medium text-[var(--brand)] hover:underline">
              winkel
            </Link>
            .
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {canRequest ? <RequestBudgetButton unit={unit} /> : null}
          <Link href="/orders" className={buttonVariants({ variant: "outline" })}>
            <ClipboardList className="h-4 w-4" /> Mijn bestellingen
          </Link>
          <Link href="/products" className={buttonVariants({ variant: "ghost" })}>
            <Store className="h-4 w-4" /> Naar de winkel
          </Link>
        </div>
      </div>
    </Block>
  );
}
