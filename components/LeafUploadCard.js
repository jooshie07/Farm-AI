"use client";

import { useRef, useState } from "react";
import { getTranslator } from "@/lib/i18n";

/**
 * LeafUploadCard — file input + image preview.
 * Compresses images to ≤512px before sending to reduce API payload size.
 *
 * @param {{ language: "en"|"te", onImageReady: Function, imageState: object|null }} props
 */
export default function LeafUploadCard({ language, onImageReady, imageState }) {
  const t = getTranslator(language);
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      // Compress: max 512px on longest side, quality 0.8
      const MAX = 512;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) {
          height = Math.round((height * MAX) / width);
          width = MAX;
        } else {
          width = Math.round((width * MAX) / height);
          height = MAX;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const compressed = canvas.toDataURL("image/jpeg", 0.82);
      const base64 = compressed.split(",")[1];
      onImageReady({ file, base64, previewUrl: compressed, mimeType: "image/jpeg" });
    };

    img.onerror = () => {
      // Fallback: send as-is without compression
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        const base64 = dataUrl.split(",")[1];
        onImageReady({ file, base64, previewUrl: dataUrl });
      };
      reader.readAsDataURL(file);
    };

    img.src = objectUrl;
  };

  const handleFileChange = (e) => {
    processFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="card animate-fadein">
      <h2 className="card-title">{t("uploadTitle")}</h2>
      <p className="mb-3 text-sm text-gray-500">{t("uploadInstruction")}</p>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 transition ${
          dragOver
            ? "border-forest bg-pill-bg"
            : "border-gray-200 hover:border-forest/40 hover:bg-canvas"
        }`}
      >
        {imageState?.previewUrl ? (
          /* Image preview */
          <img
            src={imageState.previewUrl}
            alt="Selected leaf"
            className="max-h-48 rounded-lg object-contain shadow-sm"
          />
        ) : (
          /* Placeholder icon */
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-12 w-12"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span className="text-sm">{t("uploadBtn")}</span>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        id="leaf-upload-input"
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Status / change button */}
      {imageState && (
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm text-forest">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            {t("uploadReady")}
          </span>
          <button
            id="change-photo-btn"
            onClick={() => inputRef.current?.click()}
            className="text-xs text-leaf underline underline-offset-2"
          >
            {t("uploadChange")}
          </button>
        </div>
      )}
    </div>
  );
}
