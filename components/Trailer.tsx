"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/pages";
import { Icon } from "./Icons";
import { ease } from "./Motion";
import { Placeholder } from "./Placeholder";

type Props = { src?: string; poster?: string; label: string };

// The studio film in a plain centred box at its own 16:9 shape, never wider than 1100px so the
// 1920×1080 source stays sharp. Browsers only autoplay muted video, so it starts silent and the viewer
// turns the sound on. Reduced-motion users get a paused video and press play themselves.
export function Trailer({ src, poster, label }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Autoplay (muted) only while the film is on screen; off screen it pauses so it stops decoding
  // frames while you scroll the rest of the page. A film the viewer paused stays paused.
  const userPaused = useRef(false);
  useEffect(() => {
    const v = video.current;
    const el = section.current;
    if (!v || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!userPaused.current) v.play().catch(() => setPlaying(false));
      } else if (!v.paused) v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play();
  };
  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    userPaused.current = !v.paused;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <section ref={section} aria-label={label} className="frame py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <p className="index whitespace-nowrap">
            <span>1.0</span>
            {label}
          </p>
          {src && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="pill pill-ghost !p-2.5"
                aria-label={playing ? ui.pause : ui.play}
              >
                <Icon name={playing ? "pause" : "play"} className="size-4" />
              </button>
              <button type="button" onClick={toggleSound} className="pill pill-ghost !px-4 !py-2.5 whitespace-nowrap" aria-pressed={!muted}>
                <Icon name={muted ? "mute" : "sound"} className="size-4" />
                {muted ? ui.soundOn : ui.soundOff}
              </button>
            </div>
          )}
        </div>

        {src ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease }}
            className="relative aspect-video overflow-hidden rounded-[22px] border hairline bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
            data-cursor={muted ? ui.cursorSound : ui.cursorMute}
            onClick={toggleSound}
          >
            <video
              ref={video}
              className="absolute inset-0 h-full w-full object-cover"
              src={src}
              poster={poster}
              width={1920}
              height={1080}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={label}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
          </motion.div>
        ) : (
          <Placeholder label={`${label}, with sound`} className="aspect-video" />
        )}
      </div>
    </section>
  );
}
