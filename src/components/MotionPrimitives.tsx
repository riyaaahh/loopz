"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="scroll-progress-bar"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
  style?: CSSProperties;
}

export function RevealBlock({
  children,
  delay = 0,
  y = 32,
  x = 0,
  scale = 0.97,
  className,
  style,
}: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  yRange?: [number, number];
  rotateRange?: [number, number];
  scaleRange?: [number, number];
  className?: string;
  style?: CSSProperties;
}

export function ScrollParallaxLayer({
  children,
  yRange = [24, -24],
  rotateRange = [0, 0],
  scaleRange = [1, 1],
  className,
  style,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });
  const y = useTransform(smooth, [0, 1], yRange);
  const rotate = useTransform(smooth, [0, 1], rotateRange);
  const scale = useTransform(smooth, [0, 0.5, 1], [scaleRange[0], scaleRange[1], scaleRange[0]]);

  if (reduced) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, y, rotate, scale, willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollTimelineWrapper({
  children,
  className = "timeline-list",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div ref={ref} className={className}>
      {!reduced && (
        <motion.span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 11,
            top: 14,
            bottom: 18,
            width: 2.5,
            borderRadius: 99,
            background: "linear-gradient(180deg, var(--accent), var(--sage), var(--butter))",
            transformOrigin: "top",
            scaleY,
            zIndex: 0,
          }}
        />
      )}
      {children}
    </div>
  );
}
