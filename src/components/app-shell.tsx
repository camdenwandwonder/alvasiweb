import { Suspense } from "react";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar, type SidebarNavItem } from "@/components/app-sidebar";
import { CommandPalette } from "@/components/command-palette";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CartButton } from "@/components/cart/cart-button";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { HeaderAllowance } from "@/components/cart/header-allowance";
import { HulpKnop } from "@/components/handleiding/hulp-knop";
import { ToonMij } from "@/components/handleiding/toon-mij";
import type { Rol } from "@/handleiding/schema";

export function AppShell({
  brandName,
  subtitle,
  logoUrl,
  logoIconUrl,
  primaryColor,
  secondaryColor,
  items,
  userName,
  userEmail,
  accountHref,
  showCart = false,
  activePath,
  helpRol,
  helpBasePath,
  helpRolParam,
  children,
}: {
  brandName: string;
  subtitle: string;
  logoUrl?: string | null;
  /** Square icon; preferred in the 32px brand slot. */
  logoIconUrl?: string | null;
  primaryColor?: string;
  secondaryColor?: string;
  items: SidebarNavItem[];
  userName: string;
  userEmail: string;
  accountHref: string;
  /** Cart button in the header plus its drawer (ordering users only). */
  showCart?: boolean;
  /** Pretend to be on this path (used by the manual's capture mode). */
  activePath?: string;
  /** Manual: the reader's role and where the manual lives ("/handleiding" or "/admin/handleiding"). */
  helpRol?: Rol;
  helpBasePath?: string;
  /** Alvasi reading another role: kept as ?rol= on manual links. */
  helpRolParam?: string;
  children: React.ReactNode;
}) {
  const brand = primaryColor ?? "#0f172a";
  const brand2 = secondaryColor ?? "#6366f1";
  // Map the company's brand color onto the design-system tokens so that every
  // `bg-primary`, focus ring and sidebar accent across the member/manager
  // portal visibly adopts the company's colors (not just a few accents).
  const style = {
    "--brand": brand,
    "--brand-2": brand2,
    "--primary": brand,
    "--primary-foreground": "var(--brand-foreground)",
    "--ring": brand,
    "--sidebar-primary": brand,
    "--sidebar-ring": brand,
    "--accent": "color-mix(in oklch, var(--brand) 10%, var(--background))",
    "--accent-foreground": brand,
  } as React.CSSProperties;

  return (
    <SidebarProvider style={style}>
      <CommandPalette items={items} helpBasePath={helpBasePath} helpRol={helpRol} helpRolParam={helpRolParam} />
      <AppSidebar
        brandName={brandName}
        subtitle={subtitle}
        logoUrl={logoIconUrl || logoUrl}
        items={items}
        userName={userName}
        userEmail={userEmail}
        accountHref={accountHref}
        activePath={activePath}
      />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-5" />
          <Breadcrumbs path={activePath} />
          <div className="ml-auto flex items-center gap-2">
            {showCart ? <HeaderAllowance /> : null}
            {helpRol && helpBasePath ? <HulpKnop rol={helpRol} basePath={helpBasePath} rolParam={helpRolParam} /> : null}
            {showCart ? <CartButton /> : null}
          </div>
        </header>
        {showCart ? <CartDrawer /> : null}
        {helpRol && helpBasePath ? (
          <Suspense fallback={null}>
            <ToonMij basePath={helpBasePath} rol={helpRol} />
          </Suspense>
        ) : null}
        <div className="p-4 md:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
