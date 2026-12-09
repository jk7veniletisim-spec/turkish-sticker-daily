import { describe, expect, it } from "vitest";

import { MAX_VIDEO_BYTES, validateVideoFile } from "@/lib/videos";

describe("video upload rules", () => {
  it("accepts an MP4 at the size limit", () => {
    expect(validateVideoFile({ type: "video/mp4", size: MAX_VIDEO_BYTES })).toEqual({
      ok: true,
      extension: "mp4",
    });
  });

  it("rejects a video over 50 MB", () => {
    expect(validateVideoFile({ type: "video/mp4", size: 50 * 1024 * 1024 + 1 }).ok).toBe(false);
  });

  it("rejects files that are not videos", () => {
    expect(validateVideoFile({ type: "image/png", size: 1000 }).ok).toBe(false);
  });
});
