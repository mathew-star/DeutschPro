"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { adminSignIn } from "@/app/admin/login/actions";
import { safeRedirectPath } from "@/lib/security/safe-redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = safeRedirectPath(searchParams.get("redirect"), "/admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await adminSignIn({ email, password });
    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push(redirect);
    router.refresh();
  }

  return (
    <Card className="w-full max-w-md rounded-3xl border-[#EAEAE5] bg-white p-2 shadow-[0_12px_44px_-20px_rgba(25,25,25,0.25)] sm:p-4">
      <CardHeader>
        <div className="mb-5 flex size-11 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#2546E8]" aria-hidden>
          <span className="h-1 w-6 rounded-full bg-white" />
          <span className="ml-1.5 h-1 w-6 rounded-full bg-white" />
          <span className="mr-2 h-1 w-4 rounded-full bg-[#FF633D]" />
        </div>
        <CardTitle>
          {/* CardTitle renders a div; the page needs a real top-level heading. */}
          <h1 className="font-[family-name:var(--font-onest)] text-2xl tracking-tight">Welcome back.</h1>
        </CardTitle>
        <CardDescription>Sign in to manage WortSchicht.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
              <Input
              id="email"
              type="email"
                className="h-12 rounded-xl text-base"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
              <Input
              id="password"
              type="password"
                className="h-12 rounded-xl text-base"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="h-12 w-full rounded-xl bg-[#2546E8] text-white hover:bg-[#1C3AD2]" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
