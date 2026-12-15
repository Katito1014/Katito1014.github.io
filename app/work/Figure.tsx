"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ResearchFigure } from "../data/projects";

export function Figure({ figure }: { figure: ResearchFigure }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { caption, ...image } = figure;
  return (
    <figure>
      <button className="zoom" onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge figure: ${caption}`}>
        <Image {...image} alt={image.alt} unoptimized />
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dialog} aria-label={caption}>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
        <Image {...image} alt={image.alt} unoptimized />
        <p>{caption}</p>
      </dialog>
    </figure>
  );
}
