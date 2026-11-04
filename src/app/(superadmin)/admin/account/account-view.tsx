import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/primitives";
import { LogoutButton } from "@/components/logout-button";

/** The Alvasi account page; the page and the manual's capture mode both use it. */
export function AdminAccountView({ name, email }: { name: string | null; email: string | null }) {
  return (
    <div className="max-w-xl">
      <PageHeader title="Account" description="Je Alvasi-beheeraccount." />

      <Card className="mb-6" data-help-id="account-gegevens">
        <CardHeader>
          <CardTitle className="text-base">Gegevens</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Naam</span>
            <span className="font-medium">{name ?? "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">E-mail</span>
            <span className="font-medium">{email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rol</span>
            <span className="font-medium">Superadmin</span>
          </div>
        </CardContent>
      </Card>

      <span data-help-id="account-uitloggen">
        <LogoutButton />
      </span>
    </div>
  );
}
