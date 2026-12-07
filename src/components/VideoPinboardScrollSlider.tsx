"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "./MediaSlot";
import { RevealBlock } from "./MotionPrimitives";

const VIDEO_PIN_TAGS = [
  "core memory ♥",
  "pov: us ✦",
  "favorite laugh",
  "golden hour",
  "always you",
  "cute chaos",
  "little moment",
  "my person ♥",
  "on repeat ✦",
  "forever us",
];

const VIDEO_CARD_TINTS = [
  { border: "rgba(226, 152, 174, 0.45)", pillBg: "rgba(255, 245, 248, 0.94)", pillBorder: "rgba(226, 152, 174, 0.48)", pillColor: "#c94b72", tape: "" },
  { border: "rgba(92, 130, 102, 0.36)", pillBg: "rgba(239, 246, 236, 0.94)", pillBorder: "rgba(92, 130, 102, 0.42)", pillColor: "#4e7558", tape: "sage" },
  { border: "rgba(200, 141, 50, 0.36)", pillBg: "rgba(255, 247, 229, 0.94)", pillBorder: "rgba(200, 141, 50, 0.42)", pillColor: "#9c6a1c", tape: "butter" },
  { border: "rgba(124, 94, 176, 0.36)", pillBg: "rgba(244, 239, 253, 0.94)", pillBorder: "rgba(124, 94, 176, 0.42)", pillColor: "#7253a6", tape: "lilac" },
];

export function VideoPinboardScrollSlider({
  videos,
  onReplaceVideo,
  onInspectVideo,
}: {
  videos: string[];
  onReplaceVideo: (index: number, url: string) => void;
  onInspectVideo: (videoSrc: string, label: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState({ maxTravel: 2000, runwayPx: 0 });

  useEffect(() => {
    const updateMetrics = () => {
      if (!trackRef.current || !stageRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = stageRef.current.clientWidth;
      const viewportHeight = window.innerHeight || 820;
      const travel = Math.max(0, trackWidth - viewportWidth);
      const runway = travel > 0 ? Math.round(viewportHeight + travel * 0.85) : viewportHeight;
      setMetrics({ maxTravel: travel, runwayPx: runway });
    };

    updateMetrics();
    const observer = new ResizeObserver(updateMetrics);
    if (trackRef.current) observer.observe(trackRef.current);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", updateMetrics);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [videos.length]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0005,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -metrics.maxTravel]);

  return (
    <section
      id="dump"
      ref={runwayRef}
      style={{
        position: "relative",
        height: shouldReduceMotion
          ? "auto"
          : metrics.runwayPx > 0
            ? `${metrics.runwayPx}px`
            : "250svh",
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: shouldReduceMotion ? "relative" : "sticky",
          top: 0,
          height: shouldReduceMotion ? "auto" : "100svh",
          padding: shouldReduceMotion ? "36px 0 40px" : "24px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <RevealBlock y={22}>
          <div style={{ textAlign: "center", marginBottom: 22, padding: "0 6vw" }}>
            <span className="cute-pill lilac" style={{ marginBottom: 10 }}>
              10 · Moving Memories · Autoplaying ♥
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(36px, 5.5vw, 66px)",
                margin: 0,
                lineHeight: 1.05,
                color: "var(--fg)",
              }}
            >
              Video Pinboard
            </h2>
            <p
              className="font-sue-ellen"
              style={{
                margin: "4px 0 0",
                fontSize: 22,
                color: "var(--lilac)",
                opacity: 0.9,
              }}
            >
              keep scrolling to watch every clip glide by →
            </p>
          </div>
        </RevealBlock>

        <div
          style={{
            width: "100%",
            overflow: shouldReduceMotion ? "auto" : "visible",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 4%, black 91%, transparent 97%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 4%, black 91%, transparent 97%)",
          }}
        >
          <motion.div
            ref={trackRef}
            style={{
              x: shouldReduceMotion ? 0 : x,
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "20px clamp(72px, 9vw, 128px) 22px clamp(24px, 6vw, 84px)",
              width: "max-content",
              willChange: "transform",
            }}
          >
            {videos.map((src, i) => {
              const style = VIDEO_CARD_TINTS[i % VIDEO_CARD_TINTS.length];
              const isLandscape = i === 1 || i === 6 || i === 9;
              const tilt = i % 2 === 0 ? -1.3 : 1.3;
              const verticalOffset = i % 2 === 0 ? -8 : 14;

              return (
                <motion.div
                  key={`video-slide-${i}`}
                  className="mosaic-tile"
                  style={{
                    flex: "0 0 auto",
                    width: isLandscape
                      ? "clamp(290px, 28vw, 370px)"
                      : "clamp(242px, 22vw, 298px)",
                    aspectRatio: isLandscape ? "4 / 3" : "3 / 4",
                    maxHeight: "50svh",
                    marginTop: verticalOffset,
                    border: `2px solid ${style.border}`,
                    overflow: "visible",
                  }}
                  initial={{ opacity: 0, y: 26, rotate: tilt }}
                  whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                >
                  {i % 2 === 0 && (
                    <span
                      className={`washi-tape ${style.tape}`}
                      style={{
                        left: "34%",
                        top: -11,
                        width: 76,
                        height: 20,
                        transform: `rotate(${i % 4 === 0 ? -3 : 3}deg)`,
                      }}
                    />
                  )}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      borderRadius: 20,
                      overflow: "hidden",
                    }}
                  >
                    <MediaSlot
                      src={src}
                      kind="video"
                      index={i}
                      label={`Video ${i + 1}`}
                      onReplace={(url) => onReplaceVideo(i, url)}
                      onInspectVideo={onInspectVideo}
                    />
                    <span
                      className="font-gochi"
                      style={{
                        position: "absolute",
                        left: 12,
                        bottom: 12,
                        zIndex: 4,
                        fontSize: 14,
                        color: style.pillColor,
                        background: style.pillBg,
                        border: `1px solid ${style.pillBorder}`,
                        backdropFilter: "blur(8px)",
                        padding: "3px 11px",
                        borderRadius: 999,
                        pointerEvents: "none",
                      }}
                    >
                      {VIDEO_PIN_TAGS[i] ?? "us ♥"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Soft Scroll-Triggered Progress Track */}
        {!shouldReduceMotion && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              marginTop: 14,
              padding: "0 6vw",
            }}
          >
            <div
              style={{
                width: "min(280px, 54vw)",
                height: 5,
                borderRadius: 999,
                background: "rgba(124, 94, 176, 0.16)",
                overflow: "hidden",
              }}
            >
              <motion.div
                style={{
                  width: "100%",
                  height: "100%",
                  transformOrigin: "0% 50%",
                  scaleX: smoothProgress,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #a78ee0, #e87a9a, #f4c977)",
                }}
              />
            </div>
            <span className="font-gochi" style={{ fontSize: 15, color: "var(--lilac)" }}>
              ♥ {videos.length} clips
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
