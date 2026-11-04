"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { CartProvider } from "@/components/cart";
import type { SidebarNavItem } from "@/components/app-sidebar";
import { BEDRIJF, MENSEN } from "./voorbeeldbedrijf";

type Rol = "medewerker" | "beheerder" | "superadmin";

const NAV: Record<Rol, SidebarNavItem[]> = {
  medewerker: [
    { href: "/products", label: "Winkel", icon: "shop", group: "Bestellen" },
    { href: "/cart", label: "Winkelwagen", icon: "cart", group: "Bestellen" },
    { href: "/orders", label: "Bestellingen", icon: "orders", group: "Bestellen" },
    { href: "/profile", label: "Mijn profiel", icon: "profile", group: "Account" },
    { href: "/handleiding", label: "Handleiding", icon: "help", group: "Account" },
  ],
  beheerder: [
    { href: "/dashboard", label: "Start", icon: "dashboard", group: "Bestellen" },
    { href: "/products", label: "Winkel", icon: "shop", group: "Bestellen" },
    { href: "/cart", label: "Winkelwagen", icon: "cart", group: "Bestellen" },
    { href: "/orders", label: "Bestellingen", icon: "orders", group: "Bestellen" },
    { href: "/approvals", label: "Goedkeuringen", icon: "approvals", group: "Beheer", badge: 2 },
    { href: "/personeel", label: "Personeel", icon: "people", group: "Beheer" },
    { href: "/settings", label: "Instellingen", icon: "settings", group: "Beheer" },
    { href: "/profile", label: "Mijn profiel", icon: "profile", group: "Account" },
    { href: "/handleiding", label: "Handleiding", icon: "help", group: "Account" },
  ],
  superadmin: [
    { href: "/admin", label: "Overzicht", icon: "dashboard", group: "Werk" },
    { href: "/admin/bestellingen", label: "Bestellingen", icon: "orders", group: "Werk" },
    { href: "/admin/orders", label: "Productie", icon: "production", group: "Werk" },
    { href: "/admin/companies", label: "Bedrijven", icon: "companies", group: "Werk" },
    { href: "/admin/catalog", label: "Catalogus", icon: "catalog", group: "Werk" },
    { href: "/admin/reports", label: "Rapportages", icon: "reports", group: "Systeem" },
    { href: "/admin/integrations", label: "Integraties", icon: "integrations", group: "Systeem" },
    { href: "/admin/config", label: "Configuratie", icon: "settings", group: "Systeem" },
    { href: "/admin/team", label: "Alvasi-team", icon: "people", group: "Systeem" },
    { href: "/admin/handleiding", label: "Handleiding", icon: "help", group: "Systeem" },
  ],
};

const WIE: Record<Rol, { name: string; email: string }> = {
  medewerker: { name: MENSEN.jan.full_name, email: MENSEN.jan.email },
  beheerder: { name: MENSEN.mark.full_name, email: MENSEN.mark.email },
  superadmin: { name: "Alvasi beheer", email: "beheer@alvasi.nl" },
};

/** Marks the page ready for the capture script once fonts and images are in. */
function Klaar() {
  useEffect(() => {
    let live = true;
    const images = Array.from(document.images).filter((i) => !i.complete);
    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      ...images.map(
        (i) =>
          new Promise<void>((r) => {
            i.addEventListener("load", () => r(), { once: true });
            i.addEventListener("error", () => r(), { once: true });
          }),
      ),
    ]).then(() => {
      if (live) setTimeout(() => document.body.setAttribute("data-opname-klaar", "1"), 150);
    });
    return () => {
      live = false;
    };
  }, []);
  return null;
}

/** Wraps a capture view in the real shell with the example company's branding. */
export function OpnameFrame({
  shell = "app",
  rol = "medewerker",
  pad,
  children,
}: {
  shell?: "app" | "admin" | "geen";
  rol?: Rol;
  pad?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const inhoud = (
    <>
      {children}
      <Klaar />
    </>
  );
  if (shell === "geen") return <div className="p-6">{inhoud}</div>;

  const admin = shell === "admin";
  return (
    <CartProvider companyId="opname" sync={false} display="euro" payment="euro">
      <AppShell
        brandName={admin ? "Alvasi" : BEDRIJF.name}
        subtitle={admin ? "Beheer" : "Bestelportaal"}
        logoUrl={admin ? null : BEDRIJF.logo_url}
        logoIconUrl={admin ? null : BEDRIJF.logo_icon_url}
        primaryColor={admin ? undefined : BEDRIJF.primary_color}
        secondaryColor={admin ? undefined : BEDRIJF.secondary_color}
        items={NAV[admin ? "superadmin" : rol].map((i) => ({ ...i, href: i.href }))}
        userName={WIE[admin ? "superadmin" : rol].name}
        userEmail={WIE[admin ? "superadmin" : rol].email}
        accountHref="/profile"
        showCart={!admin}
        activePath={pad ?? pathname}
      >
        {inhoud}
      </AppShell>
    </CartProvider>
  );
}
