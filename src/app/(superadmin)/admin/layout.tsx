import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/user";
import { AppShell } from "@/components/app-shell";
import type { SidebarNavItem } from "@/components/app-sidebar";

export const dynamic = "force-dynamic";

const NAV: SidebarNavItem[] = [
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
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.isSuperadmin) redirect("/dashboard");

  return (
    <AppShell
      brandName="Alvasi"
      subtitle="Beheer"
      items={NAV}
      userName={user.fullName ?? "Alvasi Beheer"}
      userEmail={user.email ?? ""}
      accountHref="/admin/account"
      helpRol="superadmin"
      helpBasePath="/admin/handleiding"
    >
      {children}
    </AppShell>
  );
}
