import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/user";
import { listTeam } from "@/lib/team-actions";
import { TeamView } from "./team-view";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const user = await getCurrentUser();
  if (!user?.isSuperadmin) redirect("/dashboard");
  const members = await listTeam();
  return <TeamView members={members} meId={user.id} />;
}
