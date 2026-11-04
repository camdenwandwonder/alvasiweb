import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/user";
import { AdminAccountView } from "./account-view";

export const dynamic = "force-dynamic";

export default async function AdminAccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return <AdminAccountView name={user.fullName} email={user.email} />;
}
