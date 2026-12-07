import type { Metadata } from "next";
import { ADMIN_ROLES, USER_ROLES } from "@/lib/types/roles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Settings | WortSchicht Admin",
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Platform configuration and operational reference.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Roles &amp; Admin Access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Authorization uses a single{" "}
            <code className="text-foreground">profiles.role</code> text field.
            Valid values:{" "}
            <code className="text-foreground">{USER_ROLES.join(", ")}</code>.
            Admin panel access requires{" "}
            <code className="text-foreground">{ADMIN_ROLES.join(" or ")}</code>.
          </p>
          <p>
            Seed the initial super admin with{" "}
            <code className="text-foreground">pnpm seed:admin</code>, or promote
            an existing user by id:
          </p>
          <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs text-foreground">
{`UPDATE profiles
SET role = 'super_admin'
WHERE id = '<user-uuid>';`}
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Data Layer</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <p>
            All admin content (professions, questions, vocabulary, blog posts) is
            persisted in Supabase Postgres and protected by row-level security.
            Writes are restricted to admin roles via the{" "}
            <code className="text-foreground">is_admin()</code> policy helper.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
