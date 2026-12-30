import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload, X } from "lucide-react";
import { compressImageFile } from "@/lib/image-compress";
import { useSharedData } from "@/lib/use-shared-data";

interface QueuedPhoto {
  localId: string;
  file: File;
  previewUrl: string;
  caption: string;
}

interface SharedPhotoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  replaceTarget?: {
    id: string;
    caption: string;
  } | null;
}

export function SharedPhotoUploadModal({
  isOpen,
  onClose,
  replaceTarget = null,
}: SharedPhotoUploadModalProps) {
  const { uploadPhoto, replacePhoto } = useSharedData();
  const [queue, setQueue] = useState<QueuedPhoto[]>([]);
  const [uploadedBy, setUploadedBy] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      queue.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setQueue([]);
      setError(null);
      setUploadStatus(null);
      setIsDragging(false);
      setIsUploading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isUploading) onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, isUploading, onClose]);

  if (!isOpen) return null;

  const isReplaceMode = Boolean(replaceTarget);

  const addFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (fileArray.length === 0) {
      setError("Please select valid image files (JPG, PNG, WebP, or GIF).");
      return;
    }

    setError(null);
    const selected = isReplaceMode ? fileArray.slice(0, 1) : fileArray;
    const newItems: QueuedPhoto[] = selected.map((file, idx) => ({
      localId: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      previewUrl: URL.createObjectURL(file),
      caption: isReplaceMode
        ? replaceTarget?.caption || ""
        : file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").slice(0, 60),
    }));

    if (isReplaceMode) {
      queue.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setQueue(newItems);
    } else {
      setQueue((prev) => [...prev, ...newItems]);
    }
  };

  const removeFromQueue = (localId: string) => {
    setQueue((prev) => {
      const target = prev.find((q) => q.localId === localId);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((q) => q.localId !== localId);
    });
  };

  const updateCaption = (localId: string, caption: string) => {
    setQueue((prev) =>
      prev.map((q) => (q.localId === localId ? { ...q, caption } : q)),
    );
  };

  const handleSubmit = async () => {
    if (queue.length === 0 || isUploading) return;
    setIsUploading(true);
    setError(null);

    try {
      if (isReplaceMode && replaceTarget && queue[0]) {
        setUploadStatus("Compressing & replacing photo…");
        const dataUrl = await compressImageFile(queue[0].file);
        await replacePhoto({
          id: replaceTarget.id,
          dataUrl,
          caption: queue[0].caption.trim() || replaceTarget.caption,
        });
      } else {
        for (let i = 0; i < queue.length; i++) {
          const item = queue[i]!;
          setUploadStatus(`Uploading photo ${i + 1} of ${queue.length}…`);
          const dataUrl = await compressImageFile(item.file);
          await uploadPhoto({
            dataUrl,
            caption: item.caption.trim() || "New Memory",
            uploadedBy: uploadedBy.trim() || "Friend",
          });
        }
      }
      setUploadStatus(null);
      onClose();
    } catch (err) {
      setUploadStatus(null);
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isReplaceMode ? "Replace shared photo" : "Upload shared birthday photos"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2024]/65 p-3 sm:p-5 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={() => {
        if (!isUploading) onClose();
      }}
    >
      <div
        className="relative my-auto w-full max-w-2xl rounded-2xl border border-[#E5D6CE] bg-white p-5 sm:p-8 shadow-[0_28px_72px_rgba(47,32,36,0.28)] text-[#2F2024]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#8E5B66]">
              Shared Album
            </p>
            <h3 className="mt-1 font-display italic text-2xl sm:text-3xl font-medium text-[#2F2024]">
              {isReplaceMode ? "Replace This Photo" : "Add Shared Photos"}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#6E555B] mt-1">
              {isReplaceMode
                ? "Pick a new photo to replace this one. Everyone with the code will see the update."
                : "Upload one or multiple photos — preview them here before saving to our album."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            aria-label="Close upload dialog"
            className="w-8 h-8 rounded-full bg-[#FBF6F0] hover:bg-[#F3E4E6] text-[#4F2331] border border-[#E5D6CE] flex items-center justify-center cursor-pointer disabled:opacity-50 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple={!isReplaceMode}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
          }}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !isUploading) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`flex flex-col items-center justify-center rounded-xl border border-dashed p-6 sm:p-7 text-center transition-all cursor-pointer ${
            isDragging
              ? "border-[#6B283A] bg-[#F3E4E6]/60"
              : "border-[#C9A97E] bg-[#FBF6F0]/70 hover:bg-[#F7ECEB]"
          }`}
        >
          <div className="w-11 h-11 rounded-full bg-white border border-[#E5D6CE] text-[#6B283A] flex items-center justify-center mb-2.5">
            <ImagePlus className="w-5 h-5" />
          </div>
          <p className="font-display italic text-lg text-[#2F2024]">
            {isReplaceMode ? "Click or drop a new photo here" : "Click or drag & drop photos here"}
          </p>
          <p className="font-sans text-xs text-[#6E555B] mt-1">
            JPG, PNG, WebP or GIF · auto-compressed for fast loading
          </p>
        </div>

        {!isReplaceMode && (
          <div className="mt-4">
            <label
              htmlFor="shared-photo-uploader-name"
              className="block font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E555B] mb-1.5"
            >
              Your name (optional)
            </label>
            <input
              id="shared-photo-uploader-name"
              type="text"
              maxLength={60}
              value={uploadedBy}
              onChange={(e) => setUploadedBy(e.target.value)}
              disabled={isUploading}
              placeholder="e.g. Alex or Maya"
              className="w-full rounded-lg border border-[#E3D5CE] bg-[#FBF6F0]/60 px-3.5 py-2 font-sans text-sm text-[#2F2024] placeholder:text-[#A48F93] outline-none focus:border-[#6B283A] focus:bg-white"
            />
          </div>
        )}

        {queue.length > 0 && (
          <div className="mt-4 max-h-[38vh] overflow-y-auto pr-1">
            <p className="font-sans text-xs font-medium text-[#6E555B] mb-2">
              Preview ({queue.length} {queue.length === 1 ? "photo" : "photos"})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {queue.map((item) => (
                <div
                  key={item.localId}
                  className="flex flex-col gap-2 rounded-xl border border-[#E6D8D3] bg-[#FBF6F0]/60 p-2.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EFE2E2]">
                    <img
                      src={item.previewUrl}
                      alt={item.caption || "Preview"}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeFromQueue(item.localId)}
                      disabled={isUploading}
                      aria-label="Remove preview"
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-white/95 hover:bg-[#FCEEF1] text-[#6B283A] flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    maxLength={120}
                    value={item.caption}
                    onChange={(e) => updateCaption(item.localId, e.target.value)}
                    disabled={isUploading}
                    placeholder="Add a short caption…"
                    className="w-full rounded-lg border border-[#E3D5CE] bg-white px-2.5 py-1.5 font-hand text-base text-[#2F2024] outline-none focus:border-[#6B283A]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-[#A63A4E]/30 bg-[#FCEEF1] px-3.5 py-2 text-xs text-[#8C283B] font-medium">
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            className="btn-secondary !text-sm !py-2 !px-4 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={queue.length === 0 || isUploading}
            className="btn-burgundy !text-sm !py-2.5 !px-6 inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{uploadStatus || "Saving…"}</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>
                  {isReplaceMode
                    ? "Save Replacement"
                    : `Save ${queue.length || ""} ${queue.length === 1 ? "Photo" : "Photos"}`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
