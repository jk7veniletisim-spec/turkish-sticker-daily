import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { SiteShell } from "@/components/site-shell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Yönetici Girişi - Türkiye'nin Stickerı" }, { name: "robots", content: "noindex" }],
  }),
  component: AuthPage,
});

const field =
  "mt-1.5 h-11 w-full rounded-xl border border-input bg-foreground/[0.03] px-3.5 text-sm text-foreground outline-hidden placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring/40";

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in: go straight to the admin page.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setError("E-posta veya şifre hatalı. Tekrar dener misin?");
      setBusy(false);
      return;
    }
    void navigate({ to: "/admin", replace: true });
  }

  return (
    <SiteShell>
      <section className="glass-card mx-auto w-full max-w-[400px] px-6 py-8 sm:px-9">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Yönetici Girişi</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gönderilen videoları incelemek için giriş yap.
        </p>
        <form onSubmit={onSubmit} className="mt-6">
          <label className="block text-sm font-medium text-foreground">
            E-posta
            <span className="relative block">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="admin@ornek.com"
                className={`${field} pl-10`}
              />
            </span>
          </label>
          <label className="mt-4 block text-sm font-medium text-foreground">
            Şifre
            <span className="relative block">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className={`${field} pl-10`}
              />
            </span>
          </label>
          {error ? (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="cta-button relative mt-6 flex h-11 w-full items-center justify-center rounded-2xl text-base font-bold text-primary-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            {busy ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </form>
      </section>
    </SiteShell>
  );
}
