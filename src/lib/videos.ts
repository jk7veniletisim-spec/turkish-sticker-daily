import { supabase } from "@/integrations/supabase/client";

export const VIDEO_BUCKET = "videos";
export const MAX_VIDEO_MB = 50;
export const MAX_VIDEO_BYTES = MAX_VIDEO_MB * 1024 * 1024;

const EXTENSION_BY_TYPE: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

export type VideoStatus = "pending" | "approved" | "rejected";

export type VideoItem = {
  id: string;
  title: string;
  submitterName: string | null;
  filePath: string;
  status: VideoStatus;
  likeCount: number;
  createdAt: string;
  playUrl: string | null;
  downloadUrl: string | null;
};

export type FileCheck = { ok: true; extension: string } | { ok: false; error: string };

/** Only MP4, WebM and MOV videos up to the size limit can be sent. */
export function validateVideoFile(file: { type: string; size: number }): FileCheck {
  const extension = EXTENSION_BY_TYPE[file.type];
  if (!extension) {
    return { ok: false, error: "Sadece MP4, WebM veya MOV video yükleyebilirsin." };
  }
  if (file.size <= 0) {
    return { ok: false, error: "Bu dosya boş görünüyor." };
  }
  if (file.size > MAX_VIDEO_BYTES) {
    return { ok: false, error: `Video en fazla ${MAX_VIDEO_MB} MB olabilir.` };
  }
  return { ok: true, extension };
}

function downloadName(title: string, filePath: string) {
  const extension = filePath.split(".").pop() ?? "mp4";
  const base =
    title
      .toLowerCase()
      .replace(/[^a-z0-9ğüşıöç]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "video";
  return `${base}.${extension}`;
}

/** Row-level rules decide what comes back: visitors only ever get approved videos. */
export async function fetchVideos(status: VideoStatus): Promise<VideoItem[]> {
  const { data, error } = await supabase
    .from("videos")
    .select("id, title, submitter_name, file_path, status, like_count, created_at")
    .eq("status", status)
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) throw error;
  if (data.length === 0) return [];

  const { data: signed, error: signError } = await supabase.storage
    .from(VIDEO_BUCKET)
    .createSignedUrls(
      data.map((row) => row.file_path),
      60 * 60 * 6,
    );
  if (signError) throw signError;
  const urlByPath = new Map(signed.map((s) => [s.path, s.error ? null : s.signedUrl]));

  return data.map((row) => {
    const playUrl = urlByPath.get(row.file_path) ?? null;
    return {
      id: row.id,
      title: row.title,
      submitterName: row.submitter_name,
      filePath: row.file_path,
      status: row.status as VideoStatus,
      likeCount: row.like_count,
      createdAt: row.created_at,
      playUrl,
      downloadUrl: playUrl
        ? `${playUrl}&download=${encodeURIComponent(downloadName(row.title, row.file_path))}`
        : null,
    };
  });
}

export async function submitVideo(input: { file: File; title: string; submitterName: string }) {
  const check = validateVideoFile(input.file);
  if (!check.ok) throw new Error(check.error);

  const filePath = `${crypto.randomUUID()}.${check.extension}`;
  const { error: uploadError } = await supabase.storage
    .from(VIDEO_BUCKET)
    .upload(filePath, input.file, { contentType: input.file.type });
  if (uploadError) throw uploadError;

  const { error } = await supabase.from("videos").insert({
    title: input.title.trim(),
    submitter_name: input.submitterName.trim() || null,
    file_path: filePath,
  });
  if (error) throw error;
}

export async function reviewVideo(id: string, status: VideoStatus) {
  const { error } = await supabase
    .from("videos")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

/** Admin-only (row-level rules): fix the title or sender name of a submission. */
export async function updateVideoDetails(id: string, input: { title: string; submitterName: string }) {
  const title = input.title.trim();
  if (!title) throw new Error("Başlık boş olamaz.");
  const { error } = await supabase
    .from("videos")
    .update({ title, submitter_name: input.submitterName.trim() || null })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteVideo(video: Pick<VideoItem, "id" | "filePath">) {
  const { error: fileError } = await supabase.storage.from(VIDEO_BUCKET).remove([video.filePath]);
  if (fileError) throw fileError;
  const { error } = await supabase.from("videos").delete().eq("id", video.id);
  if (error) throw error;
}

const DEVICE_KEY = "ts_device_id";
const LIKED_KEY = "ts_liked_videos";

function deviceId() {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

export function readLikedIds(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(LIKED_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

/** Likes or un-likes a video for this device; returns the new total. */
export async function toggleLike(videoId: string): Promise<{ likeCount: number; liked: string[] }> {
  const { data, error } = await supabase.rpc("toggle_video_like", {
    _video_id: videoId,
    _device_id: deviceId(),
  });
  if (error) throw error;
  const current = readLikedIds();
  const liked = current.includes(videoId)
    ? current.filter((id) => id !== videoId)
    : [...current, videoId];
  localStorage.setItem(LIKED_KEY, JSON.stringify(liked));
  return { likeCount: data, liked };
}
