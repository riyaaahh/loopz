"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  glyph: string;
  color: string;
  driftX: number;
  size: number;
}

const SPARKLE_COLORS = ["#e87a9a", "#c88d32", "#5c8266", "#7c5eb0"];
const SPARKLE_GLYPHS = ["♥", "✦", "♡", "✿"];

export function SparkleCursorTrail() {
  const [particles, setParticles] = useState<SparkleParticle[]>([]);
  const lastSpawnRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    if (prefersReduced || isCoarse) return;

    const handleMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawnRef.current < 85) return;
      lastSpawnRef.current = now;

      const idx = idRef.current++;
      const particle: SparkleParticle = {
        id: idx,
        x: e.clientX,
        y: e.clientY,
        glyph: SPARKLE_GLYPHS[idx % SPARKLE_GLYPHS.length],
        color: SPARKLE_COLORS[idx % SPARKLE_COLORS.length],
        driftX: ((idx % 5) - 2) * 8,
        size: 11 + (idx % 3) * 3,
      };

      setParticles((prev) => [...prev.slice(-11), particle]);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 55,
        overflow: "hidden",
      }}
    >
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.9, scale: 0.6, x: p.x - 6, y: p.y - 6 }}
            animate={{
              opacity: 0,
              scale: 1.25,
              x: p.x + p.driftX,
              y: p.y - 34,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            onAnimationComplete={() => {
              setParticles((prev) => prev.filter((item) => item.id !== p.id));
            }}
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              fontSize: p.size,
              lineHeight: 1,
              color: p.color,
              textShadow: "0 2px 8px rgba(240, 140, 168, 0.35)",
              userSelect: "none",
            }}
          >
            {p.glyph}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function DaysTogetherPill({ sinceDate }: { sinceDate: string }) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const start = new Date(`${sinceDate}T00:00:00`);
    const now = new Date();
    const diff = Math.max(
      1,
      Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    );
    setDays(diff);
  }, [sinceDate]);

  return (
    <span className="cute-pill" style={{ gap: 6 }}>
      <span style={{ color: "var(--accent2)" }}>♥</span>
      <span>{days !== null ? `${days} days of us` : "since july 2024"}</span>
    </span>
  );
}

export function PinLikeButton({
  initialCount = 18,
  tone = "rose",
}: {
  initialCount?: number;
  tone?: "rose" | "sage" | "butter" | "lilac";
}) {
  const [liked, setLiked] = useState(false);

  const toneMap = {
    rose: { bg: "linear-gradient(135deg, #e87a9a, #c94b72)", color: "#c94b72", border: "rgba(226, 152, 174, 0.48)" },
    sage: { bg: "linear-gradient(135deg, #749c7e, #54795d)", color: "#5c8266", border: "rgba(92, 130, 102, 0.45)" },
    butter: { bg: "linear-gradient(135deg, #e3af57, #c88d32)", color: "#9c6a1c", border: "rgba(200, 141, 50, 0.45)" },
    lilac: { bg: "linear-gradient(135deg, #9a7ed0, #7c5eb0)", color: "#7c5eb0", border: "rgba(124, 94, 176, 0.45)" },
  }[tone];

  return (
    <motion.button
      type="button"
      aria-label={liked ? "Unlike memory" : "Save memory"}
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.stopPropagation();
        setLiked((prev) => !prev);
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "5px 11px",
        borderRadius: 999,
        border: `1px solid ${toneMap.border}`,
        background: liked ? toneMap.bg : "rgba(255, 253, 249, 0.94)",
        color: liked ? "#fff" : toneMap.color,
        fontSize: 12,
        fontWeight: 700,
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(82, 42, 58, 0.1)",
        backdropFilter: "blur(8px)",
      }}
    >
      <motion.span
        animate={liked ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {liked ? "♥" : "♡"}
      </motion.span>
      <span>{liked ? initialCount + 1 : initialCount}</span>
    </motion.button>
  );
}

export function RibbonBow({
  color = "#f29bb2",
  width = 56,
}: {
  color?: string;
  width?: number;
}) {
  return (
    <motion.svg
      width={width}
      viewBox="0 0 80 48"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ display: "inline-block", filter: "drop-shadow(0 4px 10px rgba(211, 93, 130, 0.2))" }}
    >
      <path
        d="M40 22C29 9 10 8 8 20c-1.5 9 14 14 32 4zm0 0C51 9 70 8 72 20c1.5 9-14 14-32 4z"
        fill={color}
        stroke="#fff"
        strokeWidth="2"
      />
      <path
        d="M36 25l-12 19 9-2 6-15m5-2l12 19-9-2-6-15"
        fill={color}
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="23" r="6" fill="#ffd9e4" stroke="#fff" strokeWidth="2" />
    </motion.svg>
  );
}

export function ScallopDivider({ label }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 0.92, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: "16px 6vw",
        maxWidth: 960,
        margin: "0 auto",
      }}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          flex: 1,
          height: 1.5,
          transformOrigin: "right center",
          background:
            "repeating-linear-gradient(90deg, rgba(240,140,168,0.45) 0 6px, transparent 6px 12px)",
        }}
      />
      <motion.div
        initial={{ scale: 0.7, rotate: -10 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.12 }}
      >
        <RibbonBow width={40} />
      </motion.div>
      {label && (
        <span
          className="font-gochi"
          style={{ fontSize: 18, color: "var(--accent2)", whiteSpace: "nowrap" }}
        >
          {label}
        </span>
      )}
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          flex: 1,
          height: 1.5,
          transformOrigin: "left center",
          background:
            "repeating-linear-gradient(90deg, rgba(240,140,168,0.45) 0 6px, transparent 6px 12px)",
        }}
      />
    </motion.div>
  );
}

const JAR_NOTES = [
  "You make even the longest Monday classes feel like golden hour.",
  "Reminder: your smile fixes literally everything for me.",
  "18 looks dreamy on you, Kunju. Always stay this warm & chaotic ♥",
  "Still thinking about how lucky I am that our paths crossed in 9th class.",
  "My favorite playlist is just you laughing at your own jokes.",
  "Unlimited break-time laughs & ice cream treats redeemed forever ✦",
  "No matter how big the world gets, you’re always my favorite person.",
];

export function LoveJarSurprise() {
  const [noteIndex, setNoteIndex] = useState<number | null>(null);
  const [pullCount, setPullCount] = useState(0);

  const pullNote = useCallback(() => {
    setNoteIndex((prev) => (prev === null ? 0 : (prev + 1) % JAR_NOTES.length));
    setPullCount((c) => c + 1);
  }, []);

  return (
    <div className="surprise-jar-card">
      <div className="surprise-jar-inner">
        <motion.button
          type="button"
          onClick={pullNote}
          whileHover={{ scale: 1.06, rotate: [-2, 2, 0] }}
          whileTap={{ scale: 0.94, rotate: -6 }}
          aria-label="Pull a sweet note from the jar"
          style={{
            background: "transparent",
            border: 0,
            cursor: "pointer",
            padding: 8,
            position: "relative",
            flexShrink: 0,
          }}
        >
          <svg width="132" height="146" viewBox="0 0 136 150" fill="none">
            {/* Cork / Ribbon lid */}
            <rect x="42" y="10" width="52" height="16" rx="6" fill="#f7c8d6" stroke="#fff" strokeWidth="2" />
            <rect x="36" y="24" width="64" height="12" rx="6" fill="#f08ca8" stroke="#fff" strokeWidth="2" />
            {/* Glass jar body */}
            <path
              d="M34 38h68c9 0 16 7 16 16v68c0 11-9 20-20 20H38c-11 0-20-9-20-20V54c0-9 7-16 16-16z"
              fill="rgba(255, 255, 255, 0.92)"
              stroke="#f2a9be"
              strokeWidth="3"
            />
            {/* Floating paper hearts inside */}
            <text x="36" y="88" fontSize="22" fill="#f49ab4">♥</text>
            <text x="64" y="76" fontSize="20" fill="#f4c977">✦</text>
            <text x="82" y="102" fontSize="24" fill="#d35d82">♥</text>
            <text x="46" y="120" fontSize="22" fill="#e2b8f7">♥</text>
            <text x="72" y="128" fontSize="18" fill="#f49ab4">♡</text>
            {/* Glass shine */}
            <path d="M30 56v58" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          </svg>
        </motion.button>

        <div className="surprise-jar-content">
          <span className="cute-pill sage" style={{ marginBottom: 10 }}>
            ✦ Pocket Surprise · Tap the Jar ♥
          </span>
          <h3
            className="font-italiana"
            style={{ margin: "0 0 12px", fontSize: "clamp(26px, 3.6vw, 38px)", color: "var(--fg)" }}
          >
            Jar of Sweet Notes
          </h3>

          <div style={{ minHeight: 88, width: "100%" }}>
            <AnimatePresence mode="wait">
              {noteIndex === null ? (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-sue-ellen"
                  style={{ fontSize: 25, color: "var(--mut)", margin: 0 }}
                >
                  Tap the little jar to pull out a secret fortune slip ✨
                </motion.p>
              ) : (
                <motion.div
                  key={pullCount}
                  initial={{ opacity: 0, y: 14, rotate: -1.5, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotate: -0.6, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  style={{
                    background: "#fffdf6",
                    border: "1.5px dashed rgba(92, 130, 102, 0.48)",
                    borderRadius: 16,
                    padding: "14px 20px",
                    boxShadow: "0 10px 24px rgba(82, 42, 58, 0.1)",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--sage)",
                      display: "block",
                      marginBottom: 4,
                    }}
                  >
                    Note #{noteIndex + 1} of {JAR_NOTES.length} ♥
                  </span>
                  <p
                    className="font-sue-ellen"
                    style={{ margin: 0, fontSize: 27, lineHeight: 1.3, color: "var(--fg)" }}
                  >
                    “{JAR_NOTES[noteIndex]}”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BirthdayCakeWishProps {
  finalRevealMessage: string;
  onBlowOut: () => void;
}

export function BirthdayCakeWish({ finalRevealMessage, onBlowOut }: BirthdayCakeWishProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wished, setWished] = useState(false);

  const handleToggle = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setWished(true);
      onBlowOut();
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <motion.div
        whileHover={{ y: -4 }}
        style={{
          margin: "18px 0 8px",
          padding: "18px 24px",
          borderRadius: 24,
          background: "rgba(255, 255, 255, 0.88)",
          border: "1.5px solid rgba(240, 140, 168, 0.34)",
          boxShadow: "var(--shadow-card)",
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <svg width="110" height="106" viewBox="0 0 110 106" fill="none" aria-hidden="true">
          {/* Candles */}
          {[32, 55, 78].map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx - 4}
                y="24"
                width="8"
                height="24"
                rx="3"
                fill={i === 1 ? "#f4c977" : "#f7a6be"}
                stroke="#fff"
                strokeWidth="1.5"
              />
              {candlesLit ? (
                <motion.path
                  d={`M${cx} 8c4 5 5 10 0 14-5-4-4-9 0-14z`}
                  fill="#ffcb57"
                  stroke="#ff8fa3"
                  strokeWidth="1"
                  animate={{ scale: [1, 1.16, 0.94, 1], y: [0, -1.5, 0] }}
                  transition={{ duration: 0.9 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: `${cx}px 20px` }}
                />
              ) : (
                <motion.text
                  x={cx - 5}
                  y="18"
                  fontSize="12"
                  fill="#f08ca8"
                  initial={{ opacity: 0.9, y: 0 }}
                  animate={{ opacity: 0, y: -12 }}
                  transition={{ duration: 1.1 }}
                >
                  ✦
                </motion.text>
              )}
            </g>
          ))}
          {/* Top Cake Tier */}
          <rect x="22" y="46" width="66" height="22" rx="9" fill="#ffe0ea" stroke="#fff" strokeWidth="2" />
          {/* Frosting drips */}
          <path
            d="M22 52c8 6 14-2 22 4s14-2 22 4 14-3 22 2v-8c0-4-4-8-9-8H31c-5 0-9 4-9 8v-2z"
            fill="#fff8fa"
          />
          {/* Bottom Cake Tier */}
          <rect x="12" y="66" width="86" height="26" rx="11" fill="#f7b7ca" stroke="#fff" strokeWidth="2" />
          {/* Plate */}
          <ellipse cx="55" cy="96" rx="48" ry="6" fill="#fff" stroke="#f08ca8" strokeWidth="1.5" />
          {/* Cute heart on cake */}
          <text x="48" y="85" fontSize="14" fill="#fff">♥</text>
        </svg>

        <div>
          <span
            className="font-gochi"
            style={{ display: "block", fontSize: 22, color: "var(--accent2)", lineHeight: 1.1 }}
          >
            {candlesLit ? "Make an 18th wish!" : "Wish locked in ♥"}
          </span>
          <motion.button
            type="button"
            className="tap-btn"
            style={{ margin: "10px 0 0", padding: "6px 26px", fontSize: 24 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleToggle}
          >
            {candlesLit ? "BLOW CANDLES ♥" : "RELIGHT ✨"}
          </motion.button>
        </div>
      </motion.div>

      <div style={{ minHeight: 58, marginTop: 10 }}>
        <AnimatePresence mode="wait">
          {wished && (
            <motion.p
              key={candlesLit ? "lit" : "blown"}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="font-great-vibes"
              style={{
                fontSize: "clamp(34px, 4vw, 48px)",
                margin: 0,
                color: "var(--accent2)",
              }}
            >
              {finalRevealMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
