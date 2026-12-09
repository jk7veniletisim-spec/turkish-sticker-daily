import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { useEffect, useState } from "react";

import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Yönetici Girişi - Türkiye'nin Stickerı" }, { name: "robots", content: "noindex" }],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]!">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.140 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

const LOVABLE_HOST_ZONES = ["lovable.app", "lovableproject.com", "lovableproject-dev.com", "gpt-eng.com", "gptengineer.run"];

function isLovableHost() {
  const host = window.location.hostname;
  return LOVABLE_HOST_ZONES.some((zone) => host === zone || host.endsWith(`.${zone}`));
}

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in (or just returned from the sign-in provider): go to the admin page.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function signIn(provider: "google" | "lovable") {
    setBusy(true);
    setError(null);

    // The Lovable OAuth broker (/~oauth/initiate) only exists on Lovable hosting; elsewhere (Vercel, v0) it 404s.
    if (!isLovableHost()) {
      if (provider === "lovable") {
        setBusy(false);
        setError("Lovable ile giriş yalnızca Lovable üzerinde yayınlanan sitede çalışır. Google ile giriş yapabilirsin.");
        return;
      }
      const inIframe = window.self !== window.top;
      const { data, error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        // Google refuses to load inside an iframe, so in an embedded preview open sign-in in a new tab.
        options: { redirectTo: `${window.location.origin}/auth`, skipBrowserRedirect: inIframe },
      });
      if (oauthError) {
        setBusy(false);
        setError("Giriş yapılamadı. Tekrar dener misin?");
        return;
      }
      if (inIframe && data.url) {
        window.open(data.url, "_blank", "noopener");
        setBusy(false);
      }
      return;
    }

    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.redirected) return;
    setBusy(false);
    if (result.error) {
      setError("Giriş yapılamadı. Tekrar dener misin?");
      return;
    }
    void navigate({ to: "/admin", replace: true });
  }

  return (
    <SiteShell>
      <section className="glass-card mx-auto w-full max-w-[400px] px-6 py-8 text-center sm:px-9">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Yönetici Girişi</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gönderilen videoları incelemek için giriş yap.
        </p>
        <div className="mt-6 grid gap-3">
          <Button
            type="button"
            disabled={busy}
            onClick={() => signIn("google")}
            className="h-11 w-full gap-2.5 rounded-xl border border-[#8E918F] bg-[#131314] px-3 text-sm leading-5 font-medium text-[#E3E3E3] shadow-none hover:bg-[#1f1f20]"
          >
            <GoogleLogo />
            Google ile giriş yap
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => signIn("lovable")}
            className="h-11 w-full gap-2.5 rounded-xl px-3 text-sm font-medium"
          >
            <LovableMark className="size-[18px]!" />
            Lovable ile giriş yap
          </Button>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </section>
    </SiteShell>
  );
}
