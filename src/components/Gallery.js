"use client";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ images, name }) {
  const [open, setOpen] = useState(null); // index of the opened photo

  const next = useCallback(() => setOpen((i) => (i + 1) % images.length), [images.length]);
  const prev = useCallback(() => setOpen((i) => (i - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, next, prev]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <button key={src + i} onClick={() => setOpen(i)} className="aspect-[4/3] overflow-hidden rounded-box bg-base-300" aria-label={`Open photo ${i + 1} of ${images.length}`}>
            <img src={src} alt={`${name} photo ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition hover:scale-105" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="btn btn-circle btn-sm absolute right-4 top-4" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          <button className="btn btn-circle absolute left-3 top-1/2 -translate-y-1/2" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo">❮</button>
          <img src={images[open]} alt={`${name} photo ${open + 1}`} className="max-h-[85vh] max-w-full rounded object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="btn btn-circle absolute right-3 top-1/2 -translate-y-1/2" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo">❯</button>
          <p className="absolute bottom-4 text-sm text-white/80">{open + 1} / {images.length}</p>
        </div>
      )}
    </>
  );
}
