import { createFileRoute, Link } from "@tanstack/react-router";
import { Gift, PlayCircle, Sparkles, Upload } from "lucide-react";

import logoUrl from "../assets/logo.png";
import { WHATSAPP_CHANNEL_URL } from "../lib/site";

const TITLE = "Türkiye'nin Stickerı - WhatsApp Kanalı";
const DESCRIPTION =
  "En yeni, en eğlenceli ve özel tasarım WhatsApp çıkartmaları her gün burada paylaşılıyor. Sohbetlerine renk katmak için hemen kanala katıl.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const perks = [
  { icon: Sparkles, label: "Günlük Yeni Sticker" },
  { icon: Gift, label: "Tamamen Ücretsiz" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function Index() {
  return (
    <main className="page-atmosphere flex min-h-dvh items-center justify-center px-4 py-6">
      <section className="glass-card card-in w-full max-w-[440px] px-6 py-8 text-center sm:px-9 sm:py-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Resmi WhatsApp Kanalı
        </div>

        <div className="logo-ring mx-auto mt-6 size-24 rounded-full p-[2px]">
          <img
            src={logoUrl}
            alt="Türkiye'nin Stickerı logosu"
            width={96}
            height={96}
            fetchPriority="high"
            className="size-full rounded-full bg-background object-cover"
          />
        </div>

        <h1 className="mt-6 text-[28px] leading-tight font-extrabold tracking-tight text-foreground sm:text-[32px]">
          Türkiye'nin Stickerı
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          En yeni, en eğlenceli ve özel tasarım WhatsApp çıkartmaları her gün burada paylaşılıyor.
          Sohbetlerine renk katmak için hemen kanala katıl.
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-2">
          {perks.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-foreground/[0.03] px-2 py-3"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] leading-tight font-medium text-foreground/85 sm:text-xs">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button relative mt-7 flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl text-base font-bold text-primary-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <WhatsAppIcon className="size-[22px]" />
          Kanala Katıl
        </a>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            to="/videolar"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-foreground/[0.03] text-sm font-semibold text-foreground transition-colors hover:bg-foreground/[0.07]"
          >
            <PlayCircle className="size-4 text-primary" aria-hidden="true" />
            Videolar
          </Link>
          <Link
            to="/video-gonder"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-foreground/[0.03] text-sm font-semibold text-foreground transition-colors hover:bg-foreground/[0.07]"
          >
            <Upload className="size-4 text-primary" aria-hidden="true" />
            Video Gönder
          </Link>
        </div>

        <p className="mt-4 text-[11px] leading-snug text-muted-foreground/60">
          WhatsApp üzerinden tek tıkla katılabilir, dilediğiniz zaman ayrılabilirsiniz.
        </p>
        <Link
          to="/gizlilik"
          className="mt-2 inline-block text-[10px] text-muted-foreground/40 underline-offset-2 transition-colors hover:text-muted-foreground hover:underline"
        >
          Gizlilik
        </Link>
      </section>
    </main>
  );
}
