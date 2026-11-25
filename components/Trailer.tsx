"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/pages";
import { Icon } from "./Icons";
import { Placeholder } from "./Placeholder";

type Props = { src?: string; poster?: string; label: string };

// The studio film inside a tall pinned section: it opens from a small inset card to the full
// viewport as you scroll. Browsers only autoplay muted video, so it starts silent and the viewer
// turns the sound on. Reduced-motion users get a paused video and press play themselves.
export function Trailer({ src, poster, label }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.0005 });
  const inset = useTransform(p, [0.15, 0.62], [18, 0]);
  const radius = useTransform(p, [0.15, 0.62], [28, 0]);
  const clipPath = useTransform(() => `inset(${inset.get()}% ${inset.get()}% round ${radius.get()}px)`);
  const scale = useTransform(p, [0.15, 0.62], [1.18, 1]);
  const capOpacity = useTransform(p, [0.5, 0.7], [0, 1]);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => setPlaying(false));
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
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <section ref={section} aria-label={label} className="relative h-[220vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {src ? (
          <motion.div style={{ clipPath }} className="absolute inset-0 bg-card" data-cursor={muted ? ui.cursorSound : ui.cursorMute} onClick={toggleSound}>
            <motion.video
              ref={video}
              style={{ scale }}
              className="h-full w-full object-contain md:object-cover"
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
          </motion.div>
        ) : (
          <Placeholder label={`${label}, with sound`} className="absolute inset-6" />
        )}

        <motion.div
          style={{ opacity: capOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-base/80 to-transparent p-4 pt-24 md:p-10"
        >
          <p className="index">
            <span>(01)</span>
            {label}
          </p>
          {src && (
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="pill pill-ghost !border-text/30 bg-base/40 !p-3 backdrop-blur-md"
                aria-label={playing ? ui.pause : ui.play}
              >
                <Icon name={playing ? "pause" : "play"} className="size-4" />
              </button>
              <button
                type="button"
                onClick={toggleSound}
                className="pill pill-ghost !border-text/30 bg-base/40 backdrop-blur-md"
                aria-pressed={!muted}
              >
                <Icon name={muted ? "mute" : "sound"} className="size-4" />
                {muted ? ui.soundOn : ui.soundOff}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
