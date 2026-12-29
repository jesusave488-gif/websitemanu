"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import s from "./rdv.module.css";

type VideoPlayerProps = {
  src: string;
  poster: string;
  frame: { src: string; width: number; height: number };
  /** Zone de l'écran dans la coque, en % de la coque. */
  screen: { left: number; top: number; width: number; height: number };
  labels: { play: string; pause: string; soundOn: string; soundOff: string; fallback: string; note: string };
  /** Texte de la section (colonne de gauche), au-dessus des boutons. */
  children: ReactNode;
};

/**
 * La vidéo joue DANS un vrai iPhone : la vidéo occupe la zone de l'écran, la coque (PNG transparent)
 * passe par-dessus. Texte et boutons « Lire » / « Activer le son » à gauche ; gros bouton lecture au centre.
 * Aucune lecture automatique ; lecture au clic, sans le son par défaut.
 */
export default function VideoPlayer({ src, poster, frame, screen, labels, children }: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };
  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div className={s.videoGrid}>
      <div>
        {children}
        <div className={s.controls}>
          <button type="button" className={s.ctrlMain} onClick={toggle} aria-pressed={playing}>
            {playing ? labels.pause : labels.play}
          </button>
          <button type="button" onClick={toggleSound} aria-pressed={!muted}>
            {muted ? labels.soundOn : labels.soundOff}
          </button>
        </div>
      </div>

      <div className={s.videoSide}>
        <p className={`hand ${s.hand} ${s.videoNote}`} aria-hidden="true">{labels.note}</p>
        <div className={s.phoneVideo} style={{ aspectRatio: `${frame.width} / ${frame.height}` }}>
          <div
            className={s.phoneScreen}
            style={{ left: `${screen.left}%`, top: `${screen.top}%`, width: `${screen.width}%`, height: `${screen.height}%` }}
          >
            <video
              ref={ref}
              src={src}
              poster={poster}
              muted
              playsInline
              preload="metadata"
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            >
              {labels.fallback}
            </video>
          </div>
          <Image src={frame.src} alt="" width={frame.width} height={frame.height} sizes="300px" className={s.phoneFrame} />
          {!playing ? (
            <button type="button" className={s.bigPlay} onClick={toggle} aria-label={labels.play}>
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
