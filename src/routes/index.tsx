import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, Lock, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GVMC Property Tax Default Early Intervention System" },
      {
        name: "description",
        content:
          "Secure officer sign-in for the GVMC Revenue AI platform that predicts property tax defaults before the due date.",
      },
      { property: "og:title", content: "GVMC Property Tax Default Early Intervention System" },
      {
        property: "og:description",
        content: "AI-driven early intervention for Greater Visakhapatnam Municipal Corporation property tax revenue.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 400);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="brand-gradient relative hidden flex-col justify-between p-10 text-white lg:flex">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-white/15 backdrop-blur">
            <ShieldCheck className="size-6" />
          </span>
          <div>
            <p className="text-sm font-semibold">Greater Visakhapatnam Municipal Corporation</p>
            <p className="text-xs text-white/70">Revenue Department · Government of Andhra Pradesh</p>
          </div>
        </div>

        <div className="max-w-md animate-rise">
          <h1 className="text-3xl font-semibold leading-tight">
            Property Tax Default
            <br />
            Early Intervention System
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Machine-learning risk scoring identifies assessments likely to default before the due date, so ward
            officers can intervene early and protect municipal revenue.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { k: "5,000+", v: "Assessments scored" },
              { k: "94.2%", v: "Model precision" },
              { k: "8", v: "Zones covered" },
            ].map((s) => (
              <div key={s.k} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                <dt className="text-lg font-semibold">{s.k}</dt>
                <dd className="mt-0.5 text-[11px] text-white/70">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="text-xs text-white/60">Authorised personnel only · Activity is audited under GVMC IT policy</p>
      </section>

      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm animate-rise">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Building2 className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">GVMC Revenue</p>
              <p className="text-xs text-muted-foreground">Early Intervention System</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold">Officer sign in</h2>
          <p className="mt-1 text-sm text-muted-foreground">Use your GVMC revenue portal credentials.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username">Username / Employee ID</Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="username" required placeholder="GVMC-REV-1042" className="pl-9" autoComplete="username" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="pl-9"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Checkbox id="remember" /> Remember me
              </label>
              <button type="button" className="text-sm font-medium text-primary hover:underline">
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="h-11 w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Protected system. Unauthorised access is punishable under the IT Act, 2000.
          </p>
        </div>
      </section>
    </div>
  );
}
