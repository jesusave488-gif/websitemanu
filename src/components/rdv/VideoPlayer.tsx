"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./rdv.module.css";

type VideoPlayerProps = {
  src: string;
  poster: string;
  frame: { src: string; width: number; height: number };
  /** Zone de l'écran dans la coque, en % de la coque. */
  screen: { left: number; top: number; width: number; height: number };
  labels: { play: string; pause: string; soundOn: string; soundOff: string; fallback: string };
};

/**
 * La vidéo joue DANS un vrai iPhone : la vidéo occupe la zone de l'écran, la coque (PNG transparent)
 * passe par-dessus. Aucune lecture automatique ; lecture au clic, sans le son par défaut.
 */
export default function VideoPlayer({ src, poster, frame, screen, labels }: VideoPlayerProps) {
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
    <div className={s.player}>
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
            preload="none"
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          >
            {labels.fallback}
          </video>
        </div>
        <Image src={frame.src} alt="" width={frame.width} height={frame.height} sizes="320px" className={s.phoneFrame} />
        {!playing ? (
          <button type="button" className={s.bigPlay} onClick={toggle} aria-label={labels.play}>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </button>
        ) : null}
      </div>

      <div className={s.controls}>
        <button type="button" onClick={toggle} aria-pressed={playing}>
          {playing ? labels.pause : labels.play}
        </button>
        <button type="button" onClick={toggleSound} aria-pressed={!muted}>
          {muted ? labels.soundOn : labels.soundOff}
        </button>
      </div>
    </div>
  );
}
