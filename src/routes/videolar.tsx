import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Heart, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { SiteShell } from "@/components/site-shell";
import { fetchVideos, readLikedIds, toggleLike, type VideoItem } from "@/lib/videos";

const TITLE = "Videolar - Türkiye'nin Stickerı";
const DESCRIPTION =
  "Topluluğun gönderdiği ve onaylanan sticker videolarını izle, beğen ve ücretsiz indir.";

export const Route = createFileRoute("/videolar")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: VideosPage,
});

const APPROVED_KEY = ["videos", "approved"] as const;

function VideosPage() {
  const queryClient = useQueryClient();
  const [liked, setLiked] = useState<string[]>([]);
  useEffect(() => setLiked(readLikedIds()), []);

  const { data, isPending, isError } = useQuery({
    queryKey: APPROVED_KEY,
    queryFn: () => fetchVideos("approved"),
  });

  const like = useMutation({
    mutationFn: toggleLike,
    onSuccess: (result, videoId) => {
      setLiked(result.liked);
      queryClient.setQueryData<VideoItem[]>(APPROVED_KEY, (old) =>
        old?.map((v) => (v.id === videoId ? { ...v, likeCount: result.likeCount } : v)),
      );
    },
    onError: () => toast.error("Beğeni kaydedilemedi, tekrar dener misin?"),
  });

  return (
    <SiteShell>
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Videolar</h1>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Topluluğun gönderdiği videolar. Beğen, indir, sohbetlerinde kullan.
          </p>
        </div>
        <Link
          to="/video-gonder"
          className="cta-button relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl px-5 text-sm font-bold text-primary-foreground"
        >
          <Upload className="size-4" aria-hidden="true" />
          Video Gönder
        </Link>
      </div>

      {isPending ? (
        <p className="mt-16 text-center text-sm text-muted-foreground">Videolar yükleniyor…</p>
      ) : isError ? (
        <p className="mt-16 text-center text-sm text-muted-foreground">
          Videolar şu an yüklenemedi. Sayfayı yenileyip tekrar dener misin?
        </p>
      ) : data.length === 0 ? (
        <div className="glass-card mx-auto mt-12 max-w-md px-6 py-10 text-center">
          <p className="text-lg font-bold text-foreground">Henüz yayınlanan video yok</p>
          <p className="mt-2 text-sm text-muted-foreground">
            İlk videoyu sen gönder; onaylandığında burada görünecek.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((video) => {
            const isLiked = liked.includes(video.id);
            return (
              <li key={video.id} className="glass-card overflow-hidden">
                <div className="aspect-square bg-black">
                  {video.playUrl ? (
                    <video
                      src={`${video.playUrl}#t=0.1`}
                      controls
                      playsInline
                      preload="metadata"
                      className="size-full object-contain"
                    />
                  ) : null}
                </div>
                <div className="p-4">
                  <h2 className="truncate text-base font-bold text-foreground">{video.title}</h2>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {video.submitterName ? `Gönderen: ${video.submitterName}` : "Topluluk gönderisi"}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={isLiked}
                      disabled={like.isPending && like.variables === video.id}
                      onClick={() => like.mutate(video.id)}
                      className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors disabled:opacity-60 ${
                        isLiked
                          ? "border-primary/40 bg-primary/15 text-primary"
                          : "border-border bg-foreground/[0.03] text-foreground hover:bg-foreground/[0.07]"
                      }`}
                    >
                      <Heart className={`size-4 ${isLiked ? "fill-current" : ""}`} aria-hidden="true" />
                      <span>{isLiked ? "Beğenildi" : "Beğen"}</span>
                      <span className="tabular-nums opacity-70">{video.likeCount}</span>
                    </button>
                    {video.downloadUrl ? (
                      <a
                        href={video.downloadUrl}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-[filter] hover:brightness-110"
                      >
                        <Download className="size-4" aria-hidden="true" />
                        İndir
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </SiteShell>
  );
}
