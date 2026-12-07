import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Admin Login | WortSchicht",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#FCFCFA] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-8">
      <Suspense
        fallback={<Skeleton className="h-80 w-full max-w-md rounded-xl" />}
      >
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
