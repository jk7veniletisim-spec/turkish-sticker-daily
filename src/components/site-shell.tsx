import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import logoUrl from "@/assets/logo.png";

const navLink =
  "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-primary/10 data-[status=active]:text-primary";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-atmosphere min-h-dvh">
      <header className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img
            src={logoUrl}
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <span className="truncate text-sm font-bold text-foreground sm:text-base">
            Türkiye'nin Stickerı
          </span>
        </Link>
        <nav className="flex shrink-0 items-center gap-1">
          <Link to="/videolar" className={navLink}>
            Videolar
          </Link>
          <Link to="/video-gonder" className={navLink}>
            Video Gönder
          </Link>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pt-4 pb-10">{children}</main>
      <footer className="pb-6 text-center">
        <Link
          to="/gizlilik"
          className="text-[10px] text-muted-foreground/40 underline-offset-2 transition-colors hover:text-muted-foreground hover:underline"
        >
          Gizlilik
        </Link>
      </footer>
    </div>
  );
}
