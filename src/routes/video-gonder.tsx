import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Film, Upload } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { SiteShell } from "@/components/site-shell";
import { MAX_VIDEO_MB, submitVideo, validateVideoFile } from "@/lib/videos";

const TITLE = "Video Gönder - Türkiye'nin Stickerı";
const DESCRIPTION =
  "Sticker olmasını istediğin videoyu gönder. İncelendikten sonra Videolar bölümünde yayınlanır.";

export const Route = createFileRoute("/video-gonder")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: SubmitVideoPage,
});

const field =
  "mt-1.5 h-11 w-full rounded-xl border border-input bg-foreground/[0.03] px-3.5 text-sm text-foreground outline-hidden placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring/40";

function SubmitVideoPage() {
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const send = useMutation({ mutationFn: submitVideo });

  function pickFile(next: File | null) {
    send.reset();
    if (!next) {
      setFile(null);
      setFileError(null);
      return;
    }
    const check = validateVideoFile(next);
    setFile(check.ok ? next : null);
    setFileError(check.ok ? null : check.error);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!file || !title.trim()) return;
    send.mutate({ file, title, submitterName: name });
  }

  function reset() {
    setTitle("");
    setFile(null);
    setFileError(null);
    send.reset();
  }

  return (
    <SiteShell>
      <section className="glass-card mx-auto w-full max-w-[480px] px-6 py-8 sm:px-9">
        {send.isSuccess ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground">
              Videon bize ulaştı
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              İnceledikten sonra onaylanırsa Videolar bölümünde yayınlanacak.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={reset}
                className="h-11 rounded-xl border border-border bg-foreground/[0.03] text-sm font-semibold text-foreground hover:bg-foreground/[0.07]"
              >
                Bir video daha gönder
              </button>
              <Link
                to="/videolar"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:brightness-110"
              >
                Videolara git
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Video Gönder</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              Sticker olmasını istediğin videoyu yükle. Onaylanan videolar sitede yayınlanır.
            </p>

            <label className="mt-6 block cursor-pointer">
              <span className="sr-only">Video dosyası</span>
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="sr-only"
                onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
              />
              {previewUrl ? (
                <video
                  src={previewUrl}
                  controls
                  playsInline
                  className="aspect-video w-full rounded-2xl bg-black object-contain"
                />
              ) : (
                <span className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-input bg-foreground/[0.03] px-4 text-center transition-colors hover:border-primary/50">
                  <Film className="size-7 text-primary" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground">Video seçmek için dokun</span>
                  <span className="text-xs text-muted-foreground">
                    MP4, WebM veya MOV · en fazla {MAX_VIDEO_MB} MB
                  </span>
                </span>
              )}
            </label>
            {file ? (
              <p className="mt-2 truncate text-xs text-muted-foreground">
                {file.name} · dokunarak başka bir video seçebilirsin
              </p>
            ) : null}
            {fileError ? (
              <p role="alert" className="mt-2 text-sm text-destructive">
                {fileError}
              </p>
            ) : null}

            <label className="mt-5 block text-sm font-medium text-foreground">
              Başlık
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={80}
                placeholder="Örn. Şaşıran kedi"
                className={field}
              />
            </label>
            <label className="mt-4 block text-sm font-medium text-foreground">
              Adın <span className="font-normal text-muted-foreground">(isteğe bağlı)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                placeholder="Videonun altında görünür"
                className={field}
              />
            </label>

            {send.isError ? (
              <p role="alert" className="mt-4 text-sm text-destructive">
                Video gönderilemedi. Bağlantını kontrol edip tekrar dener misin?
              </p>
            ) : null}

            <button
              type="submit"
              disabled={!file || !title.trim() || send.isPending}
              className="cta-button relative mt-6 flex h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl text-base font-bold text-primary-foreground disabled:pointer-events-none disabled:opacity-50"
            >
              <Upload className="size-5" aria-hidden="true" />
              {send.isPending ? "Yükleniyor…" : "Gönder"}
            </button>
            <p className="mt-3 text-center text-[11px] leading-snug text-muted-foreground/60">
              Videoyu yükleyerek{" "}
              <Link to="/gizlilik" className="underline underline-offset-2 hover:text-muted-foreground">
                Gizlilik Politikası
              </Link>
              ’nı kabul ettiğini ve içeriğin herkese açık yayınlanabileceğini onaylarsın.
            </p>
          </form>
        )}
      </section>
    </SiteShell>
  );
}
