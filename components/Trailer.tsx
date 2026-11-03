"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { Placeholder } from "./Placeholder";

// The studio trailer. Browsers only autoplay muted video, so it starts silent and the viewer
// turns the sound on. Reduced-motion users get a paused video and press play themselves.
export function Trailer({ src, poster, label }: { src?: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => setPlaying(false));
  }, []);

  if (!src) return <Placeholder label={`${label}, with sound`} className="aspect-video w-full" />;

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play();
  };
  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <div className="relative overflow-hidden rounded-[16px] border border-line bg-card">
      <video
        ref={ref}
        className="aspect-video w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 md:right-5 md:bottom-5 md:left-5">
        <button type="button" onClick={togglePlay} className="btn btn-light !p-3" aria-label={playing ? "Pause trailer" : "Play trailer"}>
          <Icon name={playing ? "pause" : "play"} className="size-5" />
        </button>
        <button type="button" onClick={toggleSound} className="btn btn-light" aria-pressed={!muted}>
          <Icon name={muted ? "mute" : "sound"} className="size-5" />
          {muted ? "Sound on" : "Sound off"}
        </button>
      </div>
    </div>
  );
}
