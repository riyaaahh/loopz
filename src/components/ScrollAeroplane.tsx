"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useMemo } from "react";

function getFlightPoint(t: number) {
  // Keep flight tucked cleanly in the outer right margin so it never cuts across cards or videos
  const x = 95.6 + 1.35 * Math.sin(t * Math.PI * 3);
  const y = 13 + 69 * t;
  return { x, y };
}

function getFlightAngle(t: number) {
  const dx = 1.35 * Math.PI * 3 * Math.cos(t * Math.PI * 3);
  const dy = 69;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

const TRAIL_HEARTS = [
  { t: 0.16, symbol: "♥", color: "#e87a9a", size: 12 },
  { t: 0.34, symbol: "♡", color: "#f29fb8", size: 13 },
  { t: 0.52, symbol: "💕", color: "#d65d82", size: 11 },
  { t: 0.7, symbol: "♥", color: "#e87a9a", size: 12 },
  { t: 0.88, symbol: "✦", color: "#e6b85c", size: 11 },
];

function MarginHeartMilestone({
  t,
  symbol,
  color,
  size,
  progress,
}: {
  t: number;
  symbol: string;
  color: string;
  size: number;
  progress: MotionValue<number>;
}) {
  const point = useMemo(() => getFlightPoint(t), [t]);
  const opacity = useTransform(progress, [Math.max(0, t - 0.05), t + 0.02], [0, 0.9]);
  const scale = useTransform(progress, [Math.max(0, t - 0.05), t + 0.02], [0.4, 1]);

  return (
    <motion.span
      style={{
        position: "absolute",
        left: `${point.x.toFixed(2)}vw`,
        top: `${point.y.toFixed(2)}vh`,
        x: "-50%",
        y: "-50%",
        opacity,
        scale,
        color,
        fontSize: size,
        lineHeight: 1,
        textShadow: "0 2px 8px rgba(232, 122, 154, 0.38)",
        pointerEvents: "none",
      }}
    >
      {symbol}
    </motion.span>
  );
}

export function ScrollAeroplane() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.0005,
  });

  const { trailPath, tSamples, xSamples, ySamples, angleSamples } = useMemo(() => {
    const steps = 48;
    const tVals: number[] = [];
    const xVals: string[] = [];
    const yVals: string[] = [];
    const aVals: number[] = [];
    const pathParts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const { x, y } = getFlightPoint(t);
      const angle = getFlightAngle(t);
      tVals.push(t);
      xVals.push(`${x.toFixed(2)}vw`);
      yVals.push(`${y.toFixed(2)}vh`);
      aVals.push(angle);
      pathParts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
    }

    return {
      trailPath: pathParts.join(" "),
      tSamples: tVals,
      xSamples: xVals,
      ySamples: yVals,
      angleSamples: aVals,
    };
  }, []);

  const left = useTransform(smoothProgress, tSamples, xSamples);
  const top = useTransform(smoothProgress, tSamples, ySamples);
  const rotate = useTransform(smoothProgress, tSamples, angleSamples);
  const planeOpacity = useTransform(smoothProgress, [0, 0.02, 0.96, 1], [0.9, 1, 1, 0.95]);

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 35,
        overflow: "hidden",
      }}
    >
      {/* Dreamy Pastel Love Contrail Drawn Along the Side Margin */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <motion.path
          d={trailPath}
          stroke="#ffd1e0"
          strokeOpacity="0.45"
          strokeWidth="0.55"
          strokeLinecap="round"
          style={{ pathLength: smoothProgress }}
        />
        <motion.path
          d={trailPath}
          stroke="#e87a9a"
          strokeOpacity="0.62"
          strokeWidth="0.22"
          strokeDasharray="0.8 1.05"
          strokeLinecap="round"
          style={{ pathLength: smoothProgress }}
        />
      </svg>

      {/* Blooming Margin Hearts Left Behind as the Plane Flies Down */}
      {TRAIL_HEARTS.map((item) => (
        <MarginHeartMilestone
          key={item.t}
          t={item.t}
          symbol={item.symbol}
          color={item.color}
          size={item.size}
          progress={smoothProgress}
        />
      ))}

      {/* Cute Lovey-Dovey Love-Mail Propeller Aeroplane */}
      <motion.div
        style={{
          position: "absolute",
          left,
          top,
          rotate,
          opacity: planeOpacity,
          x: "-50%",
          y: "-50%",
          filter: "drop-shadow(0 8px 16px rgba(211, 93, 130, 0.24))",
        }}
      >
        {/* Soft Rose Aura Behind the Plane */}
        <motion.div
          animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255, 182, 204, 0.45), transparent 72%)",
            pointerEvents: "none",
          }}
        />

        {/* Trailing Staggered Love Hearts & Kisses Behind the Tail */}
        {[
          { left: -12, top: "38%", size: 11, color: "#e87a9a", char: "♥", delay: 0, dx: -10 },
          { left: -21, top: "24%", size: 9, color: "#f4a3bc", char: "♡", delay: 0.45, dx: -15 },
          { left: -27, top: "54%", size: 8, color: "#d65d82", char: "♥", delay: 0.85, dx: -18 },
        ].map((puff, idx) => (
          <motion.span
            key={idx}
            animate={{
              opacity: [0, 0.95, 0],
              x: [0, puff.dx],
              scale: [0.65, 1.15, 0.75],
            }}
            transition={{
              duration: 1.7,
              delay: puff.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            style={{
              position: "absolute",
              left: puff.left,
              top: puff.top,
              fontSize: puff.size,
              color: puff.color,
              lineHeight: 1,
            }}
          >
            {puff.char}
          </motion.span>
        ))}

        <svg width="58" height="44" viewBox="0 0 78 56" fill="none">
          <defs>
            <linearGradient id="loveyFuselage" x1="12" y1="18" x2="66" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff9fb" />
              <stop offset="100%" stopColor="#ffe5ee" />
            </linearGradient>
          </defs>

          {/* Tail Fin + Cute Little Ribbon Bow */}
          <path
            d="M14 26L5 11h11l9 15H14z"
            fill="#f7b3c6"
            stroke="#fffdf9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="12" r="2.1" fill="#e87a9a" />

          {/* Top Wing with Heart Accent */}
          <path
            d="M28 19L21 6h17l9 13H28z"
            fill="#e87a9a"
            stroke="#fffdf9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M32 13.5c-1.2-1.3-3-.4-2.2 1.2.6 1.1 2.2 2.2 2.2 2.2s1.6-1.1 2.2-2.2c.8-1.6-1-2.5-2.2-1.2z"
            fill="#fff8fa"
          />

          {/* Rounded Pastel Fuselage */}
          <path
            d="M12 28c0-5.4 5.2-9.5 12.5-9.5h28.5c8.4 0 14.5 4.1 14.5 9.5s-6.1 9.5-14.5 9.5H24.5C17.2 37.5 12 33.4 12 28z"
            fill="url(#loveyFuselage)"
            stroke="#e87a9a"
            strokeWidth="2.2"
          />

          {/* Rosy Stripe & Sweet Love-Envelope Stamp */}
          <path d="M19 30.8h37" stroke="#f7b3c6" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="20" y="21.5" width="11" height="7.5" rx="1.6" fill="#fffdf9" stroke="#e87a9a" strokeWidth="1.2" />
          <path d="M20.5 22l5 3.6 5-3.6" stroke="#e87a9a" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25.5" cy="25.6" r="1.4" fill="#d64d77" />

          {/* Twin Couple Windows with Two Little Hearts Inside */}
          <circle cx="40" cy="24.5" r="3.8" fill="#fff0f5" stroke="#e87a9a" strokeWidth="1.4" />
          <text x="37.6" y="26.7" fontSize="5.4" fill="#d64d77">
            ♥
          </text>
          <circle cx="49.5" cy="24.5" r="3.8" fill="#fff0f5" stroke="#e87a9a" strokeWidth="1.4" />
          <text x="47.1" y="26.7" fontSize="5.4" fill="#d64d77">
            ♥
          </text>

          {/* Cute Rosy Blushing Cheeks & Sweet Smile on Nose */}
          <circle cx="58.5" cy="29.5" r="2.1" fill="#ff9ebb" fillOpacity="0.85" />
          <path d="M59.5 26.2c.8.6 1.8.6 2.5 0" stroke="#a64362" strokeWidth="1.2" strokeLinecap="round" />

          {/* Bottom Wing */}
          <path
            d="M30 35.5l-5.5 12.5h14.5l7.2-12.5H30z"
            fill="#f7b3c6"
            stroke="#fffdf9"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Heart-Pink Spinner Nose & Golden Spinning Propeller */}
          <circle cx="68.5" cy="28" r="3.1" fill="#e87a9a" stroke="#fffdf9" strokeWidth="1.3" />
          <motion.g
            animate={{ scaleY: [1, 0.18, 1] }}
            transition={{ duration: 0.16, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "70.5px 28px" }}
          >
            <rect
              x="69"
              y="14.5"
              width="3"
              height="27"
              rx="1.5"
              fill="#f4c977"
              stroke="#c88d32"
              strokeWidth="1"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
