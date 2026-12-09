import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Check, LogOut, Pencil, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { SiteShell } from "@/components/site-shell";
import { supabase } from "@/integrations/supabase/client";
import {
  deleteVideo,
  fetchVideos,
  reviewVideo,
  updateVideoDetails,
  type VideoItem,
  type VideoStatus,
} from "@/lib/videos";

const TABS: { status: VideoStatus; label: string; empty: string }[] = [
  { status: "pending", label: "Bekleyen", empty: "İncelenmeyi bekleyen video yok." },
  { status: "approved", label: "Onaylanan", empty: "Henüz onaylanan video yok." },
  { status: "rejected", label: "Reddedilen", empty: "Reddedilen video yok." },
];

export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: (s: Record<string, unknown>): { durum?: VideoStatus } => {
    const d = s["durum"];
    return d === "approved" || d === "rejected" ? { durum: d } : {};
  },
  head: () => ({
    meta: [{ title: "Yönetim - Türkiye'nin Stickerı" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { user } = Route.useRouteContext();
  const status = Route.useSearch().durum ?? "pending";
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const admin = useQuery({
    queryKey: ["is-admin", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      if (error) throw error;
      return data;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const signOutButton = (
    <button
      type="button"
      onClick={signOut}
      className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-foreground/[0.03] px-3 text-sm font-medium text-foreground hover:bg-foreground/[0.07]"
    >
      <LogOut className="size-4" aria-hidden="true" />
      Çıkış yap
    </button>
  );

  if (admin.isPending) {
    return (
      <SiteShell>
        <p className="mt-16 text-center text-sm text-muted-foreground">Yükleniyor…</p>
      </SiteShell>
    );
  }

  if (!admin.data) {
    return (
      <SiteShell>
        <section className="glass-card mx-auto max-w-md px-6 py-10 text-center">
          <h1 className="text-xl font-extrabold text-foreground">Bu sayfa için yetkin yok</h1>
          <p className="mt-2 text-sm break-words text-muted-foreground">
            {user.email} hesabı yönetici olarak tanımlı değil.
          </p>
          <div className="mt-6 flex justify-center">{signOutButton}</div>
        </section>
      </SiteShell>
    );
  }

  const tab = TABS.find((t) => t.status === status) ?? TABS[0]!;

  return (
    <SiteShell>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Yönetim</h1>
          <p className="mt-1 truncate text-sm text-muted-foreground">{user.email}</p>
        </div>
        {signOutButton}
      </div>

      <nav className="mt-6 flex gap-1 rounded-2xl border border-border bg-foreground/[0.03] p-1 sm:w-fit">
        {TABS.map((t) => (
          <Link
            key={t.status}
            to="/admin"
            search={t.status === "pending" ? {} : { durum: t.status }}
            className={`flex-1 rounded-xl px-4 py-2 text-center text-sm font-semibold transition-colors ${
              t.status === status
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <VideoList status={status} emptyText={tab.empty} />
    </SiteShell>
  );
}

function VideoList({ status, emptyText }: { status: VideoStatus; emptyText: string }) {
  const queryClient = useQueryClient();
  const { data, isPending, isError } = useQuery({
    queryKey: ["videos", status],
    queryFn: () => fetchVideos(status),
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["videos"] });

  const review = useMutation({
    mutationFn: (v: { id: string; status: VideoStatus }) => reviewVideo(v.id, v.status),
    onSuccess: (_, v) => {
      toast.success(v.status === "approved" ? "Video yayınlandı." : "Video reddedildi.");
      return refresh();
    },
    onError: () => toast.error("İşlem yapılamadı, tekrar dener misin?"),
  });

  const remove = useMutation({
    mutationFn: (video: VideoItem) => deleteVideo(video),
    onSuccess: () => {
      toast.success("Video silindi.");
      return refresh();
    },
    onError: () => toast.error("Video silinemedi, tekrar dener misin?"),
  });

  const busy = review.isPending || remove.isPending;

  if (isPending) {
    return <p className="mt-16 text-center text-sm text-muted-foreground">Videolar yükleniyor…</p>;
  }
  if (isError) {
    return <p className="mt-16 text-center text-sm text-muted-foreground">Videolar yüklenemedi.</p>;
  }
  if (data.length === 0) {
    return <p className="mt-16 text-center text-sm text-muted-foreground">{emptyText}</p>;
  }

  return (
    <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((video) => (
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
            <VideoDetails video={video} showLikes={status === "approved"} onSaved={refresh} />
            <div className="mt-4 flex gap-2">
              {status !== "approved" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => review.mutate({ id: video.id, status: "approved" })}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:brightness-110 disabled:opacity-60"
                >
                  <Check className="size-4" aria-hidden="true" />
                  Onayla
                </button>
              ) : null}
              {status !== "rejected" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => review.mutate({ id: video.id, status: "rejected" })}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-foreground/[0.03] text-sm font-semibold text-foreground hover:bg-foreground/[0.07] disabled:opacity-60"
                >
                  <X className="size-4" aria-hidden="true" />
                  {status === "approved" ? "Yayından kaldır" : "Reddet"}
                </button>
              ) : null}
              <button
                type="button"
                disabled={busy}
                aria-label="Videoyu sil"
                onClick={() => {
                  if (window.confirm("Bu video kalıcı olarak silinsin mi?")) remove.mutate(video);
                }}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-destructive/40 text-destructive hover:bg-destructive/10 disabled:opacity-60"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

const editField =
  "mt-1 h-10 w-full rounded-xl border border-input bg-foreground/[0.03] px-3 text-sm text-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";

function VideoDetails({
  video,
  showLikes,
  onSaved,
}: {
  video: VideoItem;
  showLikes: boolean;
  onSaved: () => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(video.title);
  const [name, setName] = useState(video.submitterName ?? "");

  const save = useMutation({
    mutationFn: () => updateVideoDetails(video.id, { title, submitterName: name }),
    onSuccess: async () => {
      await onSaved();
      setEditing(false);
      toast.success("Değişiklikler kaydedildi.");
    },
    onError: () => toast.error("Kaydedilemedi, tekrar dener misin?"),
  });

  function startEditing() {
    setTitle(video.title);
    setName(video.submitterName ?? "");
    setEditing(true);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (title.trim()) save.mutate();
  }

  if (editing) {
    return (
      <form onSubmit={onSubmit}>
        <label className="block text-xs font-medium text-muted-foreground">
          Başlık
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={80}
            autoFocus
            className={editField}
          />
        </label>
        <label className="mt-3 block text-xs font-medium text-muted-foreground">
          Gönderen adı (boş bırakılabilir)
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            className={editField}
          />
        </label>
        <div className="mt-3 flex gap-2">
          <button
            type="submit"
            disabled={!title.trim() || save.isPending}
            className="h-9 flex-1 rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:brightness-110 disabled:opacity-60"
          >
            {save.isPending ? "Kaydediliyor…" : "Kaydet"}
          </button>
          <button
            type="button"
            disabled={save.isPending}
            onClick={() => setEditing(false)}
            className="h-9 flex-1 rounded-xl border border-border bg-foreground/[0.03] text-sm font-semibold text-foreground hover:bg-foreground/[0.07]"
          >
            Vazgeç
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
      <div className="min-w-0">
        <h2 className="truncate text-base font-bold text-foreground">{video.title}</h2>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {video.submitterName ?? "İsimsiz"} ·{" "}
          {new Date(video.createdAt).toLocaleString("tr-TR", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
          {showLikes ? ` · ${video.likeCount} beğeni` : ""}
        </p>
      </div>
      <button
        type="button"
        onClick={startEditing}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-foreground/[0.03] px-2.5 text-xs font-semibold text-foreground hover:bg-foreground/[0.07]"
      >
        <Pencil className="size-3.5" aria-hidden="true" />
        Düzenle
      </button>
    </div>
  );
}
