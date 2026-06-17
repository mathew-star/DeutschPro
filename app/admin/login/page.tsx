import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Admin Login | DeutschPro",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Suspense
        fallback={<Skeleton className="h-80 w-full max-w-md rounded-xl" />}
      >
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
