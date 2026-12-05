"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./rdv.module.css";

type VideoPlayerProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
  playLabel: string;
  fallback: string;
};

/**
 * Vidéo verticale (9:16) : affiche d'abord une image ; la vidéo se charge et se lance au clic,
 * sans le son (on l'active avec les contrôles). Aucune lecture automatique au chargement de la page.
 */
export default function VideoPlayer({ src, poster, width, height, playLabel, fallback }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={s.video} style={{ aspectRatio: `${width} / ${height}` }}>
      {playing ? (
        <video src={src} poster={poster} controls autoPlay muted playsInline preload="metadata" width={width} height={height}>
          {fallback}
        </video>
      ) : (
        <button type="button" className={s.videoPoster} onClick={() => setPlaying(true)} aria-label={playLabel}>
          <Image src={poster} alt="" width={width} height={height} sizes="(max-width: 900px) 80vw, 360px" />
          <span className={s.play} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
