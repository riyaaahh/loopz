"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PinLikeButton, RibbonBow } from "./CuteSurprises";
import { MediaSlot } from "./MediaSlot";
import { RevealBlock } from "./MotionPrimitives";

type Tone = "rose" | "sage" | "butter" | "lilac";

type SliderItem =
  | {
    kind: "photo";
    id: string;
    photoIdx: number;
    aspect: string;
    caption: string;
    likes: number;
    tape: "" | "pink" | "sage" | "butter" | "lilac";
    tone: Tone;
    zoom?: number;
    focus?: string;
  }
  | { kind: "gingham"; id: string }
  | { kind: "quote"; id: string };

const SLIDER_ITEMS: SliderItem[] = [
  { kind: "photo", id: "p-1", photoIdx: 1, aspect: "3 / 4", caption: "always glowing ♥", likes: 24, tape: "pink", tone: "rose" },
  { kind: "gingham", id: "editorial-gingham" },
  { kind: "photo", id: "p-11", photoIdx: 11, aspect: "3 / 4", caption: "pic in panic ♥", likes: 26, tape: "lilac", tone: "lilac" },
  { kind: "photo", id: "p-12", photoIdx: 12, aspect: "3 / 4", caption: "our little achievement ♡", likes: 31, tape: "butter", tone: "butter" },
  { kind: "photo", id: "p-10", photoIdx: 10, aspect: "3 / 4", caption: "golden days ✦", likes: 29, tape: "sage", tone: "sage" },
  { kind: "photo", id: "p-2", photoIdx: 2, aspect: "1 / 1", caption: "candid moments ✦", likes: 19, tape: "", tone: "butter" },
  { kind: "photo", id: "p-15", photoIdx: 15, aspect: "3 / 4", caption: "core memory ♥", likes: 25, tape: "pink", tone: "rose" },
  { kind: "quote", id: "editorial-quote" },
  { kind: "photo", id: "p-13", photoIdx: 13, aspect: "4 / 3", caption: "secret moments ♥", likes: 22, tape: "butter", tone: "butter" },
  { kind: "photo", id: "p-3", photoIdx: 3, aspect: "4 / 3", caption: "Valli dayy✦", likes: 23, tape: "sage", tone: "sage" },
  { kind: "photo", id: "p-4", photoIdx: 4, aspect: "4 / 3", caption: "sweetest chapter ✦", likes: 27, tape: "sage", tone: "sage" },
  { kind: "photo", id: "p-14", photoIdx: 14, aspect: "3 / 4", caption: "my favorite view ♥", likes: 35, tape: "butter", tone: "rose" },
  { kind: "photo", id: "p-16", photoIdx: 16, aspect: "3 / 4", caption: "pure happiness ♡", likes: 33, tape: "", tone: "lilac" },
  { kind: "photo", id: "p-5", photoIdx: 5, aspect: "3 / 4", caption: "where we started. ♥", likes: 30, tape: "", tone: "lilac" },
  { kind: "photo", id: "p-17", photoIdx: 17, aspect: "3 / 4", caption: "always together ✦", likes: 28, tape: "", tone: "butter" },
  { kind: "photo", id: "p-19", photoIdx: 18, aspect: "3 / 4", caption: "us being us ✦", likes: 32, tape: "butter", tone: "butter", zoom: 1.6, focus: "52% 60%" },
];

export function PinboardScrollSlider({
  photos,
  onReplacePhoto,
}: {
  photos: string[];
  onReplacePhoto: (index: number, url: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState({ maxTravel: 2400, runwayPx: 0 });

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
  }, []);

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

  const cardsMarkup = SLIDER_ITEMS.map((item, idx) => {
    const tilt = idx % 2 === 0 ? -1.4 : 1.4;
    const verticalOffset = idx % 2 === 0 ? -8 : 14;

    if (item.kind === "gingham") {
      return (
        <motion.div
          key={item.id}
          className="pin-gingham-card"
          style={{
            flex: "0 0 auto",
            width: "clamp(264px, 24vw, 318px)",
            marginTop: verticalOffset,
          }}
          initial={{ opacity: 0, y: 24, rotate: tilt }}
          whileInView={{ opacity: 1, y: 0, rotate: tilt }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
        >
          <div
            style={{
              background: "rgba(255,253,249,0.95)",
              borderRadius: 18,
              padding: "28px 20px",
              textAlign: "center",
            }}
          >
            <RibbonBow color="#8cb58f" width={46} />
            <p
              className="font-great-vibes"
              style={{
                fontSize: 36,
                margin: "10px 0 6px",
                color: "var(--sage)",
                lineHeight: 1.15,
              }}
            >
              Eighteen &amp; Radiant
            </p>
            <p className="font-sue-ellen" style={{ margin: 0, fontSize: 24, color: "var(--fg-soft)" }}>
              break-time talks · endless inside jokes
            </p>
          </div>
        </motion.div>
      );
    }

    if (item.kind === "quote") {
      return (
        <motion.div
          key={item.id}
          className="pin-quote-card"
          style={{
            flex: "0 0 auto",
            width: "clamp(264px, 24vw, 318px)",
            marginTop: verticalOffset,
          }}
          initial={{ opacity: 0, y: 24, rotate: tilt }}
          whileInView={{ opacity: 1, y: 0, rotate: tilt }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 14,
            }}
          >
            <span className="stamp-badge" style={{ transform: "rotate(-6deg)" }}>
              <b style={{ fontSize: 16 }}>18 ♥</b>
              <small style={{ fontSize: 9, letterSpacing: "0.14em" }}>EDITION</small>
            </span>
            <PinLikeButton initialCount={18} tone="sage" />
          </div>
          <p
            className="font-cormorant"
            style={{
              fontSize: 22,
              fontStyle: "italic",
              margin: 0,
              color: "var(--fg)",
              lineHeight: 1.5,
            }}
          >
            “To know you is to love every small, warm, unforgettable detail.”
          </p>
        </motion.div>
      );
    }

    const isWide = item.aspect === "4 / 3" || item.aspect === "1 / 1";
    return (
      <motion.div
        key={item.id}
        className={`pin-card tone-${item.tone}`}
        style={{
          flex: "0 0 auto",
          width: isWide ? "clamp(320px, 31vw, 410px)" : "clamp(270px, 25vw, 340px)",
          marginTop: verticalOffset,
        }}
        initial={{ opacity: 0, y: 26, rotate: tilt }}
        whileInView={{ opacity: 1, y: 0, rotate: tilt }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
      >
        {item.tape && (
          <span
            className={`washi-tape ${item.tape === "pink" ? "" : item.tape}`}
            style={{
              left: "34%",
              top: -11,
              width: 76,
              height: 20,
              transform: `rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
            }}
          />
        )}
        <div
          className="pin-media"
          style={{
            aspectRatio: item.aspect,
            maxHeight: "52svh",
            ...(item.zoom
              ? ({ "--pin-zoom": item.zoom, "--pin-origin": item.focus } as React.CSSProperties)
              : {}),
          }}
        >
          <MediaSlot
            src={photos[item.photoIdx] ?? ""}
            kind="image"
            index={item.photoIdx}
            label={`Pin Memory ${item.photoIdx + 1}`}
            onReplace={(url) => onReplacePhoto(item.photoIdx, url)}
          />
        </div>
        <div className="pin-footer">
          <span className="font-gochi" style={{ fontSize: 18, color: "var(--fg-soft)" }}>
            {item.caption}
          </span>
          <PinLikeButton initialCount={item.likes} tone={item.tone} />
        </div>
      </motion.div>
    );
  });

  return (
    <section
      id="pinboard"
      ref={runwayRef}
      style={{
        position: "relative",
        height: shouldReduceMotion
          ? "auto"
          : metrics.runwayPx > 0
            ? `${metrics.runwayPx}px`
            : "280svh",
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: shouldReduceMotion ? "relative" : "sticky",
          top: 0,
          height: shouldReduceMotion ? "auto" : "100svh",
          padding: shouldReduceMotion ? "58px 0 60px" : "24px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <RevealBlock y={22}>
          <div style={{ textAlign: "center", marginBottom: 14, padding: "0 6vw" }}>
            <span className="cute-pill" style={{ marginBottom: 10 }}>
              00 · Our Aesthetic Board · Tap ♥ to Save
            </span>
            <h2
              className="font-italiana"
              style={{ fontSize: "clamp(34px, 5vw, 60px)", margin: 0, color: "var(--fg)" }}
            >
              The Pinboard of Us
            </h2>
            <p
              className="font-sue-ellen"
              style={{
                margin: "4px 0 0",
                fontSize: 22,
                color: "var(--accent2)",
                opacity: 0.85,
              }}
            >
              keep scrolling to glide through our frames →
            </p>
          </div>
        </RevealBlock>

        <div
          style={{
            position: "relative",
            width: "100%",
            overflow: shouldReduceMotion ? "auto" : "visible",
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
            {cardsMarkup}
          </motion.div>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "4vw",
              background: "linear-gradient(to right, #ffffff, transparent)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "8vw",
              background: "linear-gradient(to left, #ffffff 28%, transparent)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />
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
                background: "rgba(232, 122, 154, 0.16)",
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
                  background: "linear-gradient(90deg, #e87a9a, #f4c977, #8cb58f)",
                }}
              />
            </div>
            <span
              className="font-gochi"
              style={{ fontSize: 15, color: "var(--accent2)" }}
            >
              ♥ {SLIDER_ITEMS.length} pins
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
