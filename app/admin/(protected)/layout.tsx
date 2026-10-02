import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth/session";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdminUser();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      user={{
        email: admin.email,
        username: admin.username ?? admin.email,
        role: admin.role,
      }}
    >
      {children}
    </AdminShell>
  );
}
