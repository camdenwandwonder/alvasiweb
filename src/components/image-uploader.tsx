"use client";

import { useRef, useState } from "react";
import { UploadCloud, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export function ImageUploader({
  name,
  bucket,
  defaultUrl,
  aspect = "video",
  fit = "cover",
  maxMb = 5,
  hint,
  onChange,
}: {
  /** Hidden input name — the resulting public URL is submitted under this. */
  name: string;
  /** Supabase Storage bucket id, e.g. "product-images" or "logos". */
  bucket: string;
  defaultUrl?: string | null;
  aspect?: "video" | "square";
  /** "contain" keeps logos whole instead of cropping them. */
  fit?: "cover" | "contain";
  maxMb?: number;
  /** Requirements shown in the empty state. */
  hint?: string;
  onChange?: (url: string) => void;
}) {
  const [url, setUrlState] = useState(defaultUrl ?? "");
  const setUrl = (u: string) => {
    setUrlState(u);
    onChange?.(u);
  };
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setError("Kies een afbeelding (PNG, JPG, WEBP of SVG).");
      return;
    }
    if (file.size > Math.min(MAX_BYTES, maxMb * 1024 * 1024)) {
      setError(`De afbeelding mag maximaal ${maxMb} MB zijn.`);
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from(bucket)
        .upload(path, file, { contentType: file.type, upsert: false });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from(bucket).getPublicUrl(path);
      setUrl(data.publicUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Uploaden is mislukt.");
    } finally {
      setUploading(false);
    }
  }

  const aspectClass = aspect === "square" ? "aspect-square" : "aspect-video";

  return (
    <div>
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-lg border bg-muted",
            aspectClass,
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Voorbeeld"
            className={cn("h-full w-full", fit === "contain" ? "object-contain p-2" : "object-cover")}
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-background/90 text-foreground shadow-sm hover:bg-background"
            aria-label="Afbeelding verwijderen"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          data-help-id="uploader-kies-bestand"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center transition",
            aspectClass,
            dragging
              ? "border-[var(--brand-2)] bg-[var(--brand-2)]/5"
              : "hover:border-foreground/30 hover:bg-muted/50",
          )}
        >
          {uploading ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Uploaden…</span>
            </>
          ) : (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <UploadCloud className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium">Klik om te uploaden of sleep een bestand hierheen</span>
              <span className="text-xs text-muted-foreground">
                {hint ?? `PNG, JPG of WEBP, maximaal ${maxMb} MB`}
              </span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />

      {error ? (
        <p className="mt-1.5 text-xs text-destructive">{error}</p>
      ) : null}
    </div>
  );
}
