import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { UPLOAD_ENTITY } from "@/shared/constants/uploads/uploads";
import { prepareUpload } from "../../../utils/form/prepareUpload";
import { useFileProcessor } from "../useFileProcessor.hook";

const upload = vi.hoisted(() => vi.fn());
vi.mock("@/shared/hooks/uploads/useUploads.hook", () => ({
  usePresignUpload: () => ({ mutateAsync: upload }),
}));
vi.mock("../../../utils/form/prepareUpload", () => ({
  prepareUpload: vi.fn(),
}));

it.each(["ticket", "bug"] as const)(
  "blocks %s submission until the attachment is added, and releases on failure",
  async (mode) => {
    const file = new File(["clip"], "clip.mp4", { type: "video/mp4" });
    const events: string[] = [];
    const { result } = renderHook(() =>
      useFileProcessor({
        mode,
        entityType:
          mode === "bug" ? UPLOAD_ENTITY.BUG_REPORTS : UPLOAD_ENTITY.TICKETS,
        entityId: "draft",
        value: [],
        imageCount: 0,
        videoCount: 0,
        maxImages: 5,
        maxVideos: 1,
        maxVideoSeconds: 60,
        fileRef: { current: null },
        onChange: () => events.push("attached"),
        onUploadingChange: (pending) => events.push(pending ? "busy" : "ready"),
      }),
    );
    vi.mocked(prepareUpload).mockResolvedValueOnce({
      ok: true,
      file,
      contentType: file.type,
      durationSeconds: 1,
    });
    upload.mockResolvedValueOnce({ url: "clip.mp4" });
    await act(async () => {
      const processing = result.current.processFile(file);
      expect(events).toEqual(["busy"]);
      await processing;
    });
    expect(events).toEqual(["busy", "attached", "ready"]);
    events.length = 0;
    vi.mocked(prepareUpload).mockResolvedValueOnce({
      ok: false,
      error: "Too long",
    });
    await act(async () => result.current.processFile(file));
    expect(events).toEqual(["busy", "ready"]);
    expect(result.current.error).toBe("Too long");
  },
);
