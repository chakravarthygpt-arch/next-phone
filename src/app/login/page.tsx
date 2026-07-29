"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Sparkles, Waves } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { DEMO_USER } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_USER.email);
  const [password, setPassword] = useState(DEMO_USER.password);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error ?? "Unable to sign in.");
      setLoading(false);
      return;
    }
    router.push("/clients");
  }

  return (
    <div className="atmosphere relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="wave-ring left-[8%] top-[18%] h-64 w-64" />
        <div
          className="wave-ring left-[12%] top-[22%] h-80 w-80"
          style={{ animationDelay: "1.2s" }}
        />
        <div
          className="wave-ring right-[10%] bottom-[12%] h-72 w-72"
          style={{ animationDelay: "0.6s" }}
        />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-10 md:grid-cols-2 md:px-8">
        <section className="animate-rise">
          <BrandMark size="lg" />
          <h1 className="mt-8 max-w-xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]">
            Reminder calls that sound human.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Run AI-powered customer reminders across clients—from upload to
            campaign to call log—in one calm workspace.
          </p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-ink-soft">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-teal" />
              Dynamic call scripts
            </div>
            <div className="flex items-center gap-2">
              <Waves size={18} className="text-teal" />
              Campaign orchestration
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-teal" />
              Secure operator access
            </div>
          </div>
        </section>

        <section className="panel relative z-10 rounded-[2rem] p-6 animate-rise-delay-1 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            Sign in
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Welcome back
          </h2>
          <p className="mt-2 text-ink-soft">
            Demo mode — any email works. Prefer the ready credentials below.
          </p>

          <form className="mt-7 space-y-4" onSubmit={onSubmit}>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-ink-soft">Email</span>
              <input
                className="input"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-ink-soft">Password</span>
              <input
                className="input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {error && (
              <p className="rounded-xl bg-rose/10 px-3 py-2 text-sm text-rose">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Enter workspace"}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-dashed border-line bg-mist/70 px-4 py-3 text-sm text-ink-soft">
            <p className="font-semibold text-ink">Demo credentials</p>
            <p className="mt-1">
              {DEMO_USER.email} · {DEMO_USER.password}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
