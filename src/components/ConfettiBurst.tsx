"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";

interface ConfettiBurstProps {
  burstKey: number;
}

const COLORS = ["#f08ca8", "#ffcad8", "#f4c977", "#e2b8f7", "#ffffff", "#e27295"];

export function ConfettiBurst({ burstKey }: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    if (burstKey === 0) return [];
    return Array.from({ length: 78 }, (_, i) => ({
      id: `${burstKey}-${i}`,
      left: `${(i * 13.7 + ((burstKey * 7) % 19)) % 100}vw`,
      delay: ((i * 17) % 80) / 100,
      duration: 2.5 + ((i * 11) % 12) / 10,
      rotate: (i % 2 === 0 ? 1 : -1) * (360 + ((i * 45) % 360)),
      color: COLORS[i % COLORS.length],
      isHeart: i % 4 === 0,
    }));
  }, [burstKey]);

  return (
    <AnimatePresence>
      {burstKey > 0 && (
        <div
          key={burstKey}
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 60,
            overflow: "hidden",
          }}
        >
          {pieces.map((p) =>
            p.isHeart ? (
              <motion.span
                key={p.id}
                initial={{ y: -28, opacity: 1, rotate: 0, scale: 0.9 }}
                animate={{ y: "110vh", opacity: [1, 1, 0], rotate: p.rotate, scale: 1.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: p.duration, delay: p.delay, ease: "linear" }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: p.left,
                  color: p.color,
                  fontSize: 16,
                  lineHeight: 1,
                  display: "block",
                  textShadow: "0 2px 6px rgba(176, 86, 114, 0.25)",
                }}
              >
                ♥
              </motion.span>
            ) : (
              <motion.i
                key={p.id}
                initial={{ y: -24, opacity: 1, rotate: 0 }}
                animate={{ y: "110vh", opacity: [1, 1, 0], rotate: p.rotate }}
                exit={{ opacity: 0 }}
                transition={{ duration: p.duration, delay: p.delay, ease: "linear" }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: p.left,
                  width: 9,
                  height: 13,
                  background: p.color,
                  display: "block",
                  borderRadius: 999,
                }}
              />
            )
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
