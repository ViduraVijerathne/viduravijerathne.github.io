"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "./projectData";

export function Gallery({ title, images }: Pick<Project, "title" | "images">) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, caption] = images[index];
  const src = "/images/projects/" + file;
  const alt = title + " — " + caption;

  function step(delta: number) {
    setZoom(false);
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  const controls = images.length > 1 && (
    <div className="gallery-controls">
      <button aria-label="Previous image" onClick={() => step(-1)}>←</button>
      <span aria-live="polite">{index + 1} / {images.length}</span>
      <button aria-label="Next image" onClick={() => step(1)}>→</button>
    </div>
  );

  return (
    <div className="gallery" role="group" aria-label={title + " gallery"}>
      <a className="gallery-stage" href={src} aria-label={"Enlarge " + alt}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          dialog.current?.showModal();
        }}>
        <span className="gallery-frame"><Image fill src={src} alt={alt} /></span>
      </a>
      <div className="gallery-bar">
        <span>{caption}</span>
        {controls}
          <button className="expand-icon" aria-label={"Enlarge " + caption} onClick={() => dialog.current?.showModal()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" />
          </svg>
          </button>
      </div>
      <dialog ref={dialog} aria-label={title} onClose={() => setZoom(false)}
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (zoom) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="viewer-toolbar">
          <strong>{title}</strong>
          <button onClick={() => setZoom(!zoom)}>{zoom ? "Fit image" : "Zoom in"}</button>
          <button aria-label="Close gallery" onClick={() => dialog.current?.close()}>✕</button>
        </div>
        <div key={file} className="viewer-image" data-zoom={zoom} tabIndex={0}>
          <Image fill src={src} alt={alt} loading="lazy" />
        </div>
        <div className="viewer-toolbar"><span>{caption}</span>{controls}</div>
      </dialog>
    </div>
  );
}
