"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { MediaSlot } from "./MediaSlot";

interface HeroSectionProps {
  photoSrc: string;
  her: string;
  him: string;
  subtitleTag: string;
  titleText: string;
  onReplacePhoto: (url: string) => void;
}

const BOKEH_ORBS = [
  { left: "12%", top: "74%", size: 8, dur: 9, delay: 0, color: "rgba(255, 206, 222, 0.68)" },
  { left: "26%", top: "82%", size: 6, dur: 11, delay: 1.1, color: "rgba(255, 232, 180, 0.62)" },
  { left: "44%", top: "78%", size: 7, dur: 10, delay: 0.6, color: "rgba(255, 206, 222, 0.55)" },
  { left: "68%", top: "80%", size: 9, dur: 12, delay: 1.7, color: "rgba(255, 232, 180, 0.6)" },
  { left: "84%", top: "72%", size: 6, dur: 9.5, delay: 0.9, color: "rgba(210, 234, 206, 0.65)" },
];

const CORNER_SPARKLES = [
  { left: "8%", top: "24%", delay: 0.2, size: 14, color: "rgba(255, 220, 232, 0.8)" },
  { left: "18%", top: "62%", delay: 1.4, size: 11, color: "rgba(255, 236, 190, 0.78)" },
  { right: "10%", top: "28%", delay: 0.8, size: 14, color: "rgba(255, 220, 232, 0.8)" },
  { right: "16%", top: "64%", delay: 1.9, size: 12, color: "rgba(255, 236, 190, 0.75)" },
];

export function HeroSection({
  photoSrc,
  her,
  him,
  subtitleTag,
  titleText,
  onReplacePhoto,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.08]);

  return (
    <section ref={heroRef} className="hero-section">
      {/* Background Cover Photo with Subtle Scroll Depth */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          y: shouldReduceMotion ? 0 : bgY,
        }}
      >
        <div className="hero-bg">
          <div style={{ position: "absolute", inset: 0 }}>
            <MediaSlot
              src={photoSrc}
              kind="image"
              index={0}
              label={`${her} & ${him}`}
              objectPosition="center 55%"
              hideReplaceBadge
              onReplace={onReplacePhoto}
            />
          </div>
        </div>
      </motion.div>

      <div className="hero-sh" />

      {/* Warm Rose & Golden Rim Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 22%, rgba(255, 224, 178, 0.22), transparent 50%), radial-gradient(circle at 50% 88%, rgba(255, 176, 204, 0.24), transparent 54%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Soft Rising Bokeh + Outer-Frame Twinkling Sparkles */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
        >
          {BOKEH_ORBS.map((orb, idx) => (
            <motion.span
              key={`orb-${idx}`}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.75, 0], y: -115 }}
              transition={{
                duration: orb.dur,
                delay: orb.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                left: orb.left,
                top: orb.top,
                width: orb.size,
                height: orb.size,
                borderRadius: "50%",
                background: orb.color,
                boxShadow: `0 0 18px ${orb.color}`,
              }}
            />
          ))}

          {CORNER_SPARKLES.map((sp, idx) => (
            <motion.svg
              key={`sparkle-${idx}`}
              viewBox="0 0 24 24"
              fill={sp.color}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: [0.15, 0.9, 0.15],
                scale: [0.65, 1.15, 0.65],
                rotate: [0, 20, 0],
              }}
              transition={{
                duration: 3.4,
                delay: sp.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                left: sp.left,
                right: sp.right,
                top: sp.top,
                width: sp.size,
                height: sp.size,
                filter: "drop-shadow(0 0 8px rgba(255, 210, 226, 0.7))",
              }}
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </motion.svg>
          ))}
        </div>
      )}

      {/* Subtle Editorial Frame Corners */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          inset: "clamp(16px, 2.2vw, 28px)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <span
          style={{
            position: "absolute",
            left: 0,
            bottom: 24,
            width: 24,
            height: 24,
            borderLeft: "1.5px solid rgba(255, 224, 234, 0.42)",
            borderBottom: "1.5px solid rgba(255, 224, 234, 0.42)",
            borderBottomLeftRadius: 8,
          }}
        />
        <span
          style={{
            position: "absolute",
            right: "clamp(18px, 3vw, 44px)",
            bottom: 24,
            width: 24,
            height: 24,
            borderRight: "1.5px solid rgba(255, 224, 234, 0.42)",
            borderBottom: "1.5px solid rgba(255, 224, 234, 0.42)",
            borderBottomRightRadius: 8,
          }}
        />
      </motion.div>

      {/* Top Editorial Pills */}
      <header className="hero-topbar">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-italiana"
          style={{
            fontSize: "clamp(19px, 2.2vw, 30px)",
            margin: 0,
            lineHeight: 1,
            color: "#fff9fb",
            background: "rgba(38, 18, 28, 0.38)",
            border: "1px solid rgba(255, 224, 234, 0.46)",
            backdropFilter: "blur(14px)",
            padding: "9px 20px",
            borderRadius: 999,
            boxShadow: "0 10px 28px rgba(26, 10, 18, 0.26)",
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <span>For {her}</span>
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.24, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              color: "#ffb6cc",
              fontSize: "0.64em",
              display: "inline-block",
              textShadow: "0 0 14px rgba(255, 182, 204, 0.85)",
            }}
          >
            ♥
          </motion.span>
        </motion.div>

        <motion.span
          initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#fff8fa",
            background: "rgba(38, 18, 28, 0.36)",
            border: "1px solid rgba(255, 224, 234, 0.42)",
            backdropFilter: "blur(14px)",
            padding: "9px 18px",
            borderRadius: 999,
            boxShadow: "0 10px 26px rgba(26, 10, 18, 0.24)",
            marginRight: "clamp(16px, 3.2vw, 46px)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>{subtitleTag}</span>
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            style={{ color: "#ffe1a8", display: "inline-block" }}
          >
            ✦
          </motion.span>
        </motion.span>
      </header>

      {/* Cinematic Scroll-Linked Display Title */}
      <motion.div
        className="hero-center"
        style={{
          y: shouldReduceMotion ? 0 : titleY,
          opacity: shouldReduceMotion ? 1 : titleOpacity,
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "16px 34px 10px",
          }}
        >
          {/* Soft Radial Backdrop Glow Behind Title */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-12px -40px",
              background:
                "radial-gradient(ellipse at center, rgba(34, 14, 24, 0.48) 0%, rgba(34, 14, 24, 0.18) 58%, transparent 78%)",
              filter: "blur(8px)",
              pointerEvents: "none",
              zIndex: -1,
            }}
          />

          <h1
            className="font-italiana"
            aria-label={titleText}
            style={{
              margin: 0,
              color: "#fffaf8",
              fontSize: "clamp(38px, 6.4vw, 94px)",
              lineHeight: 1,
              textAlign: "center",
              whiteSpace: "nowrap",
              textShadow: "0 8px 34px rgba(32, 12, 22, 0.65)",
            }}
          >
            {titleText.split("").map((char, idx) => {
              const isHighlight = /\d/.test(char);
              return (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.14 + idx * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    display: "inline-block",
                    minWidth: char === " " ? "0.28em" : undefined,
                    color: isHighlight ? "#ffb8cd" : undefined,
                    textShadow: isHighlight
                      ? "0 0 30px rgba(255, 184, 205, 0.92), 0 6px 22px rgba(46, 20, 32, 0.6)"
                      : undefined,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              );
            })}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="font-great-vibes"
            style={{
              margin: "6px 0 0",
              fontSize: "clamp(32px, 4.2vw, 52px)",
              color: "#ffd9e6",
              textShadow: "0 6px 22px rgba(32, 12, 22, 0.72)",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>{her}</span>
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1], y: [0, -2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                color: "#ffb6cc",
                fontSize: "0.78em",
                display: "inline-block",
                filter: "drop-shadow(0 0 10px rgba(255, 182, 204, 0.7))",
              }}
            >
              ♥
            </motion.span>
          </motion.p>
        </div>
      </motion.div>

      {/* Soft Feathered Transition Into White Background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 52,
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.55) 62%, #ffffff 100%)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />
    </section>
  );
}
