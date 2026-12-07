"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { LOVE_MAG_DATA, type LoveMagConfig } from "@/data/loveMag";
import { ConfettiBurst } from "./ConfettiBurst";
import { MediaLightbox } from "./MediaLightbox";
import { MediaSlot } from "./MediaSlot";
import { RevealBlock, ScrollProgressBar } from "./MotionPrimitives";

const VIDEO_SPANS: [number, number][] = [
  [6, 2],
  [4, 2],
  [2, 2],
  [3, 1],
  [3, 1],
  [2, 1],
  [2, 1],
  [2, 1],
  [3, 1],
  [3, 1],
];

const HERO_SPARKLES = [
  { left: "10%", top: "76%", size: 12, duration: 7.5, delay: 0, glyph: "♥" },
  { left: "22%", top: "64%", size: 10, duration: 9.2, delay: 1.1, glyph: "✦" },
  { left: "36%", top: "82%", size: 14, duration: 8.4, delay: 0.5, glyph: "♥" },
  { left: "52%", top: "74%", size: 9, duration: 10.1, delay: 1.8, glyph: "✦" },
  { left: "67%", top: "83%", size: 13, duration: 7.8, delay: 0.8, glyph: "♥" },
  { left: "80%", top: "67%", size: 11, duration: 9.6, delay: 1.4, glyph: "✦" },
  { left: "90%", top: "78%", size: 12, duration: 8.1, delay: 2.2, glyph: "♥" },
  { left: "16%", top: "36%", size: 10, duration: 11, delay: 0.3, glyph: "✦" },
];

const REASON_TINTS = [
  "linear-gradient(155deg, rgba(255, 240, 245, 0.95), rgba(255, 255, 255, 0.9))",
  "linear-gradient(155deg, rgba(255, 247, 232, 0.95), rgba(255, 255, 255, 0.9))",
  "linear-gradient(155deg, rgba(246, 238, 255, 0.95), rgba(255, 255, 255, 0.9))",
];

const TOC_ITEMS = [
  { num: "01", label: "How we met", href: "#met" },
  { num: "02", label: "Who’s that girl", href: "#girl" },
  { num: "03", label: "Who’s that boy", href: "#boy" },
  { num: "04", label: "The cool couple", href: "#cool" },
  { num: "05", label: "Little things", href: "#reasons" },
  { num: "06", label: "Couple quiz", href: "#play" },
  { num: "07", label: "Tiny us", href: "#childhood" },
  { num: "08", label: "From then, ’till now", href: "#then" },
  { num: "09", label: "From me to you", href: "#letter" },
  { num: "10", label: "Video dump", href: "#dump" },
  { num: "11", label: "What’s next", href: "#next" },
];

export function LoveMagPage({ initialData = LOVE_MAG_DATA }: { initialData?: LoveMagConfig }) {
  const [photos, setPhotos] = useState<string[]>(initialData.photos);
  const [videos, setVideos] = useState<string[]>(initialData.videos);
  const [extraReels, setExtraReels] = useState(initialData.extraReels);
  const [throwbackPhoto, setThrowbackPhoto] = useState<string>(initialData.throwbackPhoto);
  const [childhoodPhoto, setChildhoodPhoto] = useState<string>(initialData.childhoodPhoto);

  const [showMetSecret, setShowMetSecret] = useState(false);
  const [showChildhoodNote, setShowChildhoodNote] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<string[]>(
    () => initialData.quiz.map(() => "")
  );
  const [finalRevealed, setFinalRevealed] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{ src: string; label: string } | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], [0, 44]);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroTitleY = useTransform(heroScroll, [0, 1], [0, 56]);
  const heroTitleOpacity = useTransform(heroScroll, [0, 0.72], [1, 0.15]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20 });
  const bgParallaxX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgParallaxY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const titleParallaxX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const titleParallaxY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const heroTitleText = `${initialData.heroTitleLine1}${
    initialData.heroTitleLine2 ? ` ${initialData.heroTitleLine2}` : ""
  }`;

  const replacePhoto = (idx: number, url: string) => {
    setPhotos((prev) => prev.map((item, i) => (i === idx ? url : item)));
  };

  const replaceVideo = (idx: number, url: string) => {
    setVideos((prev) => prev.map((item, i) => (i === idx ? url : item)));
  };

  const replaceExtraReel = (idx: number, url: string) => {
    setExtraReels((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, src: url } : item))
    );
  };

  const quizStatus = useMemo(
    () =>
      initialData.quiz.map(
        (q, i) => quizAnswers[i]?.trim().toLowerCase() === q.answer.trim().toLowerCase()
      ),
    [initialData.quiz, quizAnswers]
  );

  const allQuizSolved = quizStatus.length > 0 && quizStatus.every(Boolean);

  useEffect(() => {
    if (allQuizSolved) {
      setConfettiKey((k) => k + 1);
    }
  }, [allQuizSolved]);

  const handleFinalTap = () => {
    setFinalRevealed(true);
    setConfettiKey((k) => k + 1);
  };

  const renderLetterParagraph = (paragraph: string, idx: number) => {
    const highlight = initialData.letterHighlight;
    if (!highlight || !paragraph.includes(highlight)) {
      return (
        <RevealBlock key={idx} delay={idx * 0.1}>
          <p
            className="font-sue-ellen"
            style={{
              maxWidth: 900,
              margin: "0 auto 24px",
              textAlign: "left",
              fontSize: "clamp(28px, 3.8vw, 44px)",
              lineHeight: 1.55,
              color: "var(--fg)",
            }}
          >
            {paragraph}
          </p>
        </RevealBlock>
      );
    }

    const parts = paragraph.split(highlight);
    return (
      <RevealBlock key={idx} delay={idx * 0.1}>
        <p
          className="font-sue-ellen"
          style={{
            maxWidth: 900,
            margin: "0 auto 24px",
            textAlign: "left",
            fontSize: "clamp(28px, 3.8vw, 44px)",
            lineHeight: 1.55,
            color: "var(--fg)",
          }}
        >
          {parts[0]}
          <motion.span
            initial={{ scale: 0.94, opacity: 0.7 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{
              display: "inline-block",
              border: "2.5px solid var(--accent2)",
              background: "rgba(255, 226, 236, 0.55)",
              color: "var(--accent2)",
              borderRadius: "50%",
              padding: "0 16px",
            }}
          >
            {highlight}
          </motion.span>
          {parts.slice(1).join(highlight)}
        </p>
      </RevealBlock>
    );
  };

  return (
    <main id="top">
      <ScrollProgressBar />
      <ConfettiBurst burstKey={confettiKey} />
      <MediaLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />

      {/* HERO */}
      <section
        ref={heroRef}
        className="hero-section"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <motion.div style={{ y: heroBgY, scale: heroBgScale }} className="hero-bg">
          <motion.div
            initial={{ scale: 1.1, opacity: 0.5 }}
            animate={{ scale: [1.02, 1.055, 1.02], opacity: 1 }}
            transition={{
              opacity: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              position: "absolute",
              inset: -14,
              x: bgParallaxX,
              y: bgParallaxY,
            }}
          >
            <MediaSlot
              src={photos[0]}
              kind="image"
              index={0}
              label={`${initialData.her} & ${initialData.him}`}
              objectPosition="center 60%"
              hideReplaceBadge
              onReplace={(url) => replacePhoto(0, url)}
            />
          </motion.div>
        </motion.div>

        <div className="hero-sh" />

        {/* Ambient Warm Rose & Buttercream Halo */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.22, 0.4, 0.22], scale: [0.96, 1.06, 0.96] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 52% 24%, rgba(255, 224, 178, 0.22), transparent 48%), radial-gradient(circle at 50% 85%, rgba(255, 182, 206, 0.28), transparent 54%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Floating Subtle Hearts & Sparkles */}
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
        >
          {HERO_SPARKLES.map((dot, idx) => (
            <motion.span
              key={idx}
              animate={{
                y: [0, -75, -135],
                opacity: [0, 0.85, 0],
                scale: [0.7, 1.15, 0.6],
              }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                left: dot.left,
                top: dot.top,
                fontSize: dot.size,
                lineHeight: 1,
                color: idx % 2 === 0 ? "#ffd1df" : "#ffe6a7",
                textShadow:
                  idx % 2 === 0
                    ? "0 0 12px rgba(255, 182, 206, 0.85)"
                    : "0 0 12px rgba(255, 230, 167, 0.85)",
              }}
            >
              {dot.glyph}
            </motion.span>
          ))}
        </div>

        {/* Top Bar */}
        <header className="hero-topbar">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-italiana"
            style={{
              fontSize: "clamp(22px, 2.8vw, 38px)",
              margin: 0,
              lineHeight: 1,
              color: "#fff8fa",
              background: "rgba(255, 240, 245, 0.16)",
              border: "1px solid rgba(255, 224, 234, 0.38)",
              backdropFilter: "blur(12px)",
              padding: "10px 20px",
              borderRadius: 999,
              boxShadow: "0 8px 24px rgba(46, 20, 32, 0.22)",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>For {initialData.her}</span>
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.28, 1, 1.18, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
              style={{
                color: "#ffb6cc",
                fontSize: "0.62em",
                display: "inline-block",
                textShadow: "0 0 14px rgba(255, 182, 204, 0.75)",
              }}
            >
              ♥
            </motion.span>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#fff6f9",
              background: "rgba(255, 240, 245, 0.16)",
              border: "1px solid rgba(255, 224, 234, 0.36)",
              backdropFilter: "blur(12px)",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            {initialData.subtitleTag} ✦
          </motion.span>
        </header>

        {/* Bottom Kinetic Display Title */}
        <motion.div
          style={{ y: heroTitleY, opacity: heroTitleOpacity, x: titleParallaxX }}
          className="hero-center"
        >
          <motion.div
            style={{
              y: titleParallaxY,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: 84,
                height: 3,
                background:
                  "linear-gradient(90deg, transparent, #ffb8cd, #ffe3a8, #ffb8cd, transparent)",
                marginBottom: 16,
                borderRadius: 99,
                transformOrigin: "center",
              }}
            />
            <h1
              className="font-italiana"
              aria-label={heroTitleText}
              style={{
                margin: 0,
                color: "#fffaf8",
                fontSize: "clamp(34px, 6.2vw, 90px)",
                lineHeight: 1,
                textAlign: "center",
                whiteSpace: "nowrap",
                textShadow: "0 8px 34px rgba(46, 20, 32, 0.55)",
              }}
            >
              {heroTitleText.split("").map((char, idx) => {
                const isHighlight = /\d/.test(char);
                return (
                  <span
                    key={`${char}-${idx}`}
                    style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
                  >
                    <motion.span
                      initial={{ y: "115%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: 0.18 + idx * 0.036,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        display: "inline-block",
                        minWidth: char === " " ? "0.28em" : undefined,
                        color: isHighlight ? "#ffb8cd" : undefined,
                        textShadow: isHighlight
                          ? "0 0 26px rgba(255, 184, 205, 0.75)"
                          : undefined,
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  </span>
                );
              })}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.95, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="font-great-vibes"
              style={{
                margin: "6px 0 0",
                fontSize: "clamp(26px, 3.6vw, 44px)",
                color: "#ffd6e3",
                textShadow: "0 4px 18px rgba(46, 20, 32, 0.65)",
              }}
            >
              {initialData.her} ♥
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.a
          href="#chapters"
          className="hero-scroll-cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.65, 1, 0.65], y: [0, 4, 0] }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        >
          scroll for our story ↓
        </motion.a>
      </section>

      {/* FLOATING INTRO NOTE */}
      <RevealBlock y={18}>
        <div className="hero-intro-card">
          <span className="cute-pill" style={{ marginBottom: 12 }}>
            ✦ Eighteen &amp; Adored ♥
          </span>
          <p
            className="font-cormorant"
            style={{
              margin: 0,
              fontSize: "clamp(19px, 2.2vw, 24px)",
              fontStyle: "italic",
              lineHeight: 1.65,
              color: "var(--fg-soft)",
            }}
          >
            {initialData.heroIntro}
          </p>
        </div>
      </RevealBlock>

      {/* OUR CHAPTERS */}
      <nav id="chapters" className="toc-section" aria-label="Our Chapters">
        <RevealBlock>
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <span className="cute-pill" style={{ marginBottom: 12 }}>
              ♡ Issue No. 18 · Love Scrapbook
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(38px, 6.2vw, 76px)",
                margin: 0,
                lineHeight: 1.05,
                color: "var(--fg)",
              }}
            >
              Our Chapters
            </h2>
            <p
              className="font-great-vibes"
              style={{
                margin: "2px 0 0",
                fontSize: "clamp(26px, 3vw, 36px)",
                color: "var(--accent2)",
              }}
            >
              little pages of us ♥
            </p>
          </div>
        </RevealBlock>

        <div className="toc-grid">
          {TOC_ITEMS.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="toc-link"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.03 }}
              whileHover={{ y: -3 }}
            >
              <span className="toc-link-left">
                <b className="toc-num">{item.num}</b>
                <span>{item.label}</span>
              </span>
              <span className="toc-heart" aria-hidden="true">
                ♥
              </span>
            </motion.a>
          ))}
        </div>
      </nav>

      {/* 01 · HOW WE MET */}
      <section id="met" className="met-grid">
        <RevealBlock>
          <div>
            <span className="cute-pill" style={{ marginBottom: 16 }}>
              01 · Where It Began ✦
            </span>
            <h2
              className="font-pixel"
              style={{
                fontWeight: 500,
                fontSize: "clamp(46px, 7vw, 96px)",
                lineHeight: 1.1,
                margin: "0 0 28px",
                color: "var(--accent2)",
              }}
            >
              “how
              <br />
              we met.”
            </h2>
            <div className="soft-story-card">
              <p style={{ textAlign: "justify", margin: 0, color: "var(--fg-soft)" }}>
                {initialData.metStoryLeft}
              </p>
            </div>
            <motion.button
              type="button"
              className="tap-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setShowMetSecret((prev) => !prev)}
            >
              {showMetSecret ? "HIDE SECRET" : "TAP FOR A SECRET ♥"}
            </motion.button>
            <AnimatePresence>
              {showMetSecret && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  style={{ overflow: "hidden" }}
                >
                  <p
                    style={{
                      textAlign: "justify",
                      margin: 0,
                      padding: "18px 22px",
                      borderRadius: 20,
                      background: "linear-gradient(145deg, #fff0f5, #ffe6ee)",
                      border: "1px solid rgba(240, 140, 168, 0.38)",
                      color: "var(--fg)",
                    }}
                  >
                    {initialData.metTapReveal}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.12}>
          <div>
            <div className="soft-story-card" style={{ marginBottom: 24 }}>
              <p style={{ textAlign: "justify", margin: 0, color: "var(--fg-soft)" }}>
                {initialData.metStoryRight}
              </p>
            </div>
            <div className="cut-frame">
              <span className="washi-tape left" style={{ left: "50%", top: -14, transform: "translateX(-50%) rotate(-3deg)" }} />
              <MediaSlot
                src={photos[6]}
                kind="image"
                index={6}
                label="Us"
                onReplace={(url) => replacePhoto(6, url)}
              />
            </div>
          </div>
        </RevealBlock>
      </section>

      <RevealBlock>
        <div style={{ textAlign: "center", padding: "10px 20px 30px" }}>
          <span
            className="font-pixel"
            style={{
              display: "inline-block",
              fontWeight: 500,
              fontSize: "clamp(28px, 4.5vw, 54px)",
              color: "var(--accent2)",
              background: "#fff",
              border: "2px dashed rgba(240, 140, 168, 0.45)",
              borderRadius: 999,
              padding: "10px 34px",
              boxShadow: "var(--shadow-card)",
            }}
          >
            ♥ {initialData.metDate} ✦
          </span>
        </div>
      </RevealBlock>

      {/* 02 · WHO'S THAT GIRL */}
      <section id="girl" className="who-grid">
        <RevealBlock>
          <motion.div
            className="cam-frame"
            initial={{ rotate: -8 }}
            whileInView={{ rotate: -5 }}
            whileHover={{ rotate: -1, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <span
              className="font-gochi"
              style={{
                position: "absolute",
                top: -14,
                right: 18,
                background: "#fff8eb",
                color: "var(--accent2)",
                border: "1px solid rgba(240, 140, 168, 0.4)",
                padding: "4px 14px",
                borderRadius: 999,
                fontSize: 18,
                boxShadow: "0 6px 16px rgba(176, 86, 114, 0.14)",
                zIndex: 4,
              }}
            >
              birthday girl ♥
            </span>
            <div className="in">
              <MediaSlot
                src={photos[7]}
                kind="image"
                index={7}
                label="Her"
                onReplace={(url) => replacePhoto(7, url)}
              />
            </div>
          </motion.div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div>
            <div style={{ textAlign: "right", marginBottom: 10 }}>
              <span className="cute-pill">02 · Spotlight on Her ♥</span>
            </div>
            <h2
              className="font-inter-black"
              style={{
                fontWeight: 900,
                fontSize: "clamp(52px, 8vw, 120px)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                textAlign: "right",
                letterSpacing: "-0.03em",
                color: "var(--fg)",
                margin: 0,
              }}
            >
              Who’s
              <small style={{ display: "block", fontSize: "0.58em", color: "var(--fg-soft)" }}>
                that
              </small>
            </h2>
            <span
              className="font-gochi"
              style={{
                display: "block",
                fontSize: "clamp(84px, 14vw, 195px)",
                lineHeight: 1,
                color: "var(--accent2)",
                textAlign: "right",
                margin: "-8px 0 18px",
                textShadow: "0 8px 24px rgba(211, 93, 130, 0.18)",
              }}
            >
              GIRL?
            </span>
            <div className="soft-story-card">
              <p style={{ textAlign: "justify", margin: 0, color: "var(--fg-soft)" }}>
                {initialData.girlBio}
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 03 · WHO'S THAT BOY */}
      <section id="boy" className="who-grid who-reverse">
        <RevealBlock>
          <div>
            <div className="circ-frame bw">
              <motion.span
                animate={{ rotate: [-14, -6, -14], y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  left: "-4%",
                  top: "-6%",
                  zIndex: 2,
                  fontSize: "clamp(74px, 12vw, 140px)",
                  filter: "drop-shadow(0 8px 18px rgba(176, 86, 114, 0.25))",
                  pointerEvents: "none",
                }}
              >
                🎁
              </motion.span>
              <MediaSlot
                src={photos[8]}
                kind="image"
                index={8}
                label="Him"
                onReplace={(url) => replacePhoto(8, url)}
              />
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div>
            <div style={{ marginBottom: 10 }}>
              <span className="cute-pill">03 · Yours Truly ✦</span>
            </div>
            <h2
              className="font-inter-black"
              style={{
                fontWeight: 900,
                fontSize: "clamp(52px, 8vw, 120px)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                textAlign: "left",
                letterSpacing: "-0.03em",
                color: "var(--fg)",
                margin: 0,
              }}
            >
              Who’s
              <small style={{ display: "block", fontSize: "0.58em", color: "var(--fg-soft)" }}>
                that
              </small>
            </h2>
            <span
              className="font-gochi"
              style={{
                display: "block",
                fontSize: "clamp(84px, 14vw, 195px)",
                lineHeight: 1,
                color: "var(--accent2)",
                textAlign: "left",
                margin: "-8px 0 18px",
                textShadow: "0 8px 24px rgba(211, 93, 130, 0.18)",
              }}
            >
              BOY?
            </span>
            <div className="soft-story-card">
              <p style={{ textAlign: "justify", margin: 0, color: "var(--fg-soft)" }}>
                {initialData.boyBio}
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* FULL-BLEED ANIMATED SCRIBBLE */}
      <section className="scribble-showcase">
        <MediaSlot
          src={photos[9]}
          kind="image"
          index={9}
          label="Us"
          onReplace={(url) => replacePhoto(9, url)}
        />
        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <motion.path
            d="M20 380C120 60 200 420 300 120S480 430 560 90 720 390 820 140 940 360 980 200"
            stroke="#fff7fa"
            strokeOpacity="0.82"
            strokeWidth="3.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
          />
          <motion.path
            d="M40 100C200 460 300 40 420 380S640 60 760 400 900 80 990 330"
            stroke="#ffb8cd"
            strokeOpacity="0.72"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 4.2, delay: 0.3, ease: "easeInOut" }}
          />
        </svg>
        <span
          className="cute-pill"
          style={{
            position: "absolute",
            left: 20,
            bottom: 20,
            zIndex: 4,
            pointerEvents: "none",
          }}
        >
          ♥ every moment feels like magic ✦
        </span>
      </section>

      {/* 04 · THE COOL COUPLE */}
      <section id="cool" className="cool-grid">
        <RevealBlock>
          <div>
            <span className="cute-pill" style={{ marginBottom: 16 }}>
              04 · Us Together ♥
            </span>
            <h2
              className="font-inter-black"
              style={{
                fontWeight: 800,
                fontSize: "clamp(64px, 12vw, 175px)",
                lineHeight: 0.98,
                letterSpacing: "-0.07em",
                color: "var(--fg)",
                margin: 0,
              }}
            >
              the cool
              <br />
              <span style={{ color: "var(--accent2)" }}>couple.</span>
            </h2>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.12}>
          <div
            className="soft-story-card"
            style={{
              background: "linear-gradient(155deg, rgba(255, 244, 248, 0.95), rgba(255, 255, 255, 0.92))",
              transform: "rotate(1deg)",
            }}
          >
            <div
              className="font-sue-ellen"
              style={{
                fontSize: "clamp(30px, 3.2vw, 44px)",
                lineHeight: 1.25,
                color: "var(--accent2)",
              }}
            >
              turning 18 &amp; still my favorite human ♥
            </div>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.75,
                marginTop: 18,
                marginBottom: 0,
                color: "var(--fg-soft)",
              }}
            >
              {initialData.coolCoupleCaption}
            </p>
          </div>
        </RevealBlock>
      </section>

      {/* 05 · LITTLE THINGS */}
      <section id="reasons" style={{ padding: "72px 6vw 40px" }}>
        <RevealBlock>
          <div style={{ textAlign: "center", marginBottom: 46 }}>
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              05 · Little Things I Adore ♥
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(38px, 6vw, 74px)",
                margin: 0,
                lineHeight: 1.1,
                color: "var(--fg)",
              }}
            >
              Why It’s Always You
            </h2>
          </div>
        </RevealBlock>

        <div className="reasons-grid">
          {initialData.reasons.map((note, idx) => (
            <motion.article
              key={note.tag}
              className="reason-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6, borderColor: "rgba(240, 140, 168, 0.8)" }}
              style={{ background: REASON_TINTS[idx % REASON_TINTS.length] }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    color: "var(--accent2)",
                    background: "#fff",
                    padding: "4px 12px",
                    borderRadius: 999,
                    border: "1px solid rgba(240, 140, 168, 0.35)",
                  }}
                >
                  {note.tag}
                </span>
                <span style={{ color: "var(--accent)", fontSize: 16 }}>♥</span>
              </div>
              <h3
                className="font-italiana"
                style={{ fontSize: 25, margin: "0 0 10px", lineHeight: 1.25, color: "var(--fg)" }}
              >
                {note.title}
              </h3>
              <p style={{ margin: 0, color: "var(--fg-soft)", fontSize: 16, lineHeight: 1.65 }}>
                {note.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 06 · COUPLE QUIZ */}
      <section
        id="play"
        style={{ padding: "96px 6vw", maxWidth: 920, margin: "auto", textAlign: "center" }}
      >
        <RevealBlock>
          <div className="quiz-card">
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              06 · Mini Game ✦
            </span>
            <h2
              className="font-italiana"
              style={{ margin: "0 0 8px", fontSize: "clamp(42px, 7vw, 84px)", color: "var(--fg)" }}
            >
              Let’s Play
            </h2>
            <div
              className="font-sue-ellen"
              style={{ fontSize: 34, marginBottom: 24, color: "var(--accent2)" }}
            >
              Couple Quizzz Time: how well do you know us?
            </div>

            {initialData.quiz.map((q, i) => {
              const isOk = quizStatus[i];
              return (
                <motion.div
                  key={q.question}
                  className={`quiz-row ${isOk ? "ok" : ""}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <span>
                    {i + 1}. {q.question}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input
                      maxLength={20}
                      value={quizAnswers[i] ?? ""}
                      placeholder={q.hint ? `(${q.hint})` : "type..."}
                      aria-label={`answer ${i + 1}`}
                      onChange={(e) => {
                        const val = e.target.value;
                        setQuizAnswers((prev) => prev.map((a, idx) => (idx === i ? val : a)));
                      }}
                    />
                    <motion.span
                      animate={isOk ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                      style={{
                        color: isOk ? "var(--accent2)" : "rgba(240, 140, 168, 0.5)",
                        fontSize: 22,
                      }}
                    >
                      {isOk ? "♥" : "♡"}
                    </motion.span>
                  </div>
                </motion.div>
              );
            })}

            <AnimatePresence>
              {allQuizSolved && (
                <motion.p
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-great-vibes"
                  style={{
                    fontSize: 40,
                    color: "var(--accent2)",
                    marginTop: 26,
                    marginBottom: 4,
                  }}
                >
                  3/3 — You know us by heart! ♥
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </RevealBlock>
      </section>

      {/* 07 · TINY US (CHILDHOOD NOSTALGIA) */}
      <section id="childhood" className="childhood-grid">
        <RevealBlock>
          <div className="childhood-polaroid-wrap">
            {/* Floating "tiny us" sticker tag */}
            <motion.span
              className="font-gochi"
              initial={{ rotate: -8, scale: 0.9, opacity: 0 }}
              whileInView={{ rotate: -6, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{
                position: "absolute",
                right: "-6%",
                top: "-8%",
                zIndex: 6,
                background: "#fff4f7",
                color: "var(--accent2)",
                border: "1.5px solid rgba(240, 140, 168, 0.45)",
                padding: "8px 22px 12px",
                fontSize: "clamp(24px, 3vw, 34px)",
                lineHeight: 1,
                borderRadius: 12,
                boxShadow: "0 10px 26px rgba(176, 86, 114, 0.18)",
                pointerEvents: "none",
              }}
            >
              tiny us ♥
            </motion.span>

            {/* Sparkle doodle */}
            <motion.svg
              viewBox="0 0 64 64"
              fill="none"
              stroke="#f4c977"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ scale: [1, 1.14, 1], rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                left: "-12%",
                bottom: "10%",
                width: 48,
                zIndex: 6,
                pointerEvents: "none",
              }}
            >
              <path d="M32 6v14M32 44v14M6 32h14M44 32h14M14 14l9 9M41 41l9 9M50 14l-9 9M23 41l-9 9" />
            </motion.svg>

            <motion.div
              className="childhood-polaroid"
              initial={{ rotate: -4 }}
              whileInView={{ rotate: -2.5 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 210, damping: 18 }}
            >
              <span className="washi-tape left" />
              <span className="washi-tape right butter" />
              <div className="in">
                <MediaSlot
                  src={childhoodPhoto}
                  kind="image"
                  index={10}
                  label="Tiny Us Childhood"
                  onReplace={(url) => setChildhoodPhoto(url)}
                />
              </div>
              <p
                className="font-sue-ellen"
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 0,
                  right: 0,
                  margin: 0,
                  textAlign: "center",
                  color: "var(--fg)",
                  fontSize: 28,
                  lineHeight: 1,
                }}
              >
                {initialData.childhoodCaption}
              </p>
            </motion.div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.12}>
          <div style={{ textAlign: "left" }}>
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              07 · Before We Even Knew ♥
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(44px, 7vw, 88px)",
                margin: "0 0 12px",
                lineHeight: 1,
                color: "var(--fg)",
              }}
            >
              Little{" "}
              <i
                className="font-great-vibes"
                style={{
                  fontStyle: "normal",
                  textTransform: "none",
                  color: "var(--accent2)",
                  fontSize: "1.18em",
                }}
              >
                Us
              </i>
            </h2>
            <div className="soft-story-card" style={{ margin: "16px 0 6px" }}>
              <p style={{ color: "var(--fg-soft)", margin: 0 }}>
                {initialData.childhoodStory}
              </p>
            </div>

            <motion.button
              type="button"
              className="tap-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setShowChildhoodNote((prev) => !prev)}
            >
              {showChildhoodNote ? "HIDE NOTE" : "PEEK NOTE ♥"}
            </motion.button>

            <AnimatePresence>
              {showChildhoodNote && (
                <motion.p
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="font-sue-ellen"
                  style={{
                    fontSize: 30,
                    lineHeight: 1.35,
                    color: "var(--accent2)",
                    background: "#fff0f4",
                    border: "1px solid rgba(240, 140, 168, 0.35)",
                    borderRadius: 18,
                    padding: "12px 20px",
                    margin: "4px 0 0",
                    overflow: "hidden",
                  }}
                >
                  {initialData.childhoodSecretNote}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </RevealBlock>
      </section>

      {/* 08 · FROM THEN, 'TILL NOW */}
      <section id="then" style={{ textAlign: "center", padding: "90px 6vw 0" }}>
        <RevealBlock>
          <span className="cute-pill" style={{ marginBottom: 14 }}>
            08 · Our Timeline ✦
          </span>
          <div className="font-sue-ellen" style={{ fontSize: 38, color: "var(--fg-soft)" }}>
            How lucky are we
          </div>
          <h2
            className="font-italiana"
            style={{
              fontSize: "clamp(40px, 7.5vw, 98px)",
              margin: 0,
              lineHeight: 1,
              color: "var(--fg)",
            }}
          >
            From then,
          </h2>
          <h3
            className="font-great-vibes"
            style={{
              fontSize: "clamp(68px, 13vw, 175px)",
              margin: 0,
              fontWeight: 400,
              color: "var(--accent2)",
            }}
          >
            ’Till now
          </h3>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="kid-frame">
            <span
              className="font-sue-ellen"
              style={{
                position: "absolute",
                left: "-6%",
                top: "-6%",
                maxWidth: 220,
                fontSize: 24,
                lineHeight: 1.15,
                textAlign: "left",
                color: "var(--fg)",
                background: "#fff8eb",
                padding: "8px 14px",
                borderRadius: 14,
                border: "1px solid rgba(240, 140, 168, 0.32)",
                boxShadow: "0 8px 20px rgba(176, 86, 114, 0.12)",
                transform: "rotate(-4deg)",
                zIndex: 2,
              }}
            >
              I was doing fine until I saw our old pictures.
            </span>

            <svg
              viewBox="0 0 100 100"
              fill="none"
              stroke="#e8799a"
              strokeWidth="5"
              strokeLinecap="round"
              style={{ position: "absolute", left: "-12%", top: "24%", width: "26%", zIndex: 2 }}
            >
              <motion.path
                d="M50 88C10 58 8 28 28 20c12-4 20 4 22 12 2-8 10-16 22-12 20 8 18 38-22 68zM48 80C18 56 16 32 30 27M56 78C84 52 86 34 72 26"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </svg>

            <MediaSlot
              src={throwbackPhoto || photos[5]}
              kind="image"
              index={5}
              label="Then"
              onReplace={(url) => setThrowbackPhoto(url)}
            />
          </div>
        </RevealBlock>

        <div className="timeline-list">
          {initialData.timeline.map((item, idx) => (
            <RevealBlock key={item.date} delay={idx * 0.08}>
              <div className="timeline-item">
                <span className="timeline-dot" aria-hidden="true">
                  ♥
                </span>
                <div
                  className="font-sue-ellen"
                  style={{ fontSize: 30, lineHeight: 1.25, color: "var(--fg)" }}
                >
                  <b style={{ color: "var(--accent2)", fontWeight: 400 }}>{item.date}</b>
                  <br />
                  {item.text}
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* 09 · FROM ME TO YOU (THE LETTER) */}
      <section id="letter" style={{ padding: "120px 6vw 50px", textAlign: "center" }}>
        <RevealBlock>
          <span className="cute-pill" style={{ marginBottom: 14 }}>
            09 · A Love Note For You ♥
          </span>
          <h2
            className="font-sue-ellen"
            style={{
              fontSize: "clamp(54px, 10vw, 150px)",
              lineHeight: 1,
              letterSpacing: "0.06em",
              margin: "0 0 64px",
              fontWeight: 400,
              color: "var(--fg)",
            }}
          >
            FROM ME TO YOU
          </h2>
        </RevealBlock>

        <div className="letter-card">
          <div className="wax-seal" aria-hidden="true">
            ♥
          </div>
          {initialData.letterParagraphs.map((para, idx) => renderLetterParagraph(para, idx))}
          <RevealBlock delay={0.2}>
            <p
              className="font-great-vibes"
              style={{
                textAlign: "right",
                fontSize: "clamp(34px, 4vw, 48px)",
                color: "var(--accent2)",
                margin: "24px 0 0",
              }}
            >
              — {initialData.him} ♥
            </p>
          </RevealBlock>
        </div>
      </section>

      <RevealBlock>
        <div style={{ textAlign: "center", padding: "56px 18px 80px" }}>
          <p
            className="font-sue-ellen"
            style={{
              display: "inline-block",
              fontSize: "clamp(30px, 5vw, 64px)",
              margin: 0,
              padding: "10px 36px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #fff0f4, #fff9ec)",
              border: "1.5px solid rgba(240, 140, 168, 0.35)",
              color: "var(--accent2)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {initialData.letterSignOff} ♥
          </p>
        </div>
      </RevealBlock>

      {/* 10 · VIDEO DUMP (10 AUTOPLAYING VIDEOS BENTO MOSAIC) */}
      <section id="dump" style={{ paddingTop: 20 }}>
        <RevealBlock>
          <div style={{ textAlign: "center", marginBottom: 30, padding: "0 6vw" }}>
            <span className="cute-pill" style={{ marginBottom: 12 }}>
              10 · Moving Memories · Autoplaying ♥
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(38px, 6vw, 72px)",
                margin: 0,
                lineHeight: 1.05,
                color: "var(--fg)",
              }}
            >
              Video Dump
            </h2>
          </div>
        </RevealBlock>

        <div className="mosaic-grid">
          {videos.map((src, i) => {
            const [colSpan, rowSpan] = VIDEO_SPANS[i] ?? [2, 1];
            return (
              <motion.div
                key={i}
                className="mosaic-tile"
                style={{
                  gridColumn: `span ${colSpan}`,
                  gridRow: `span ${rowSpan}`,
                }}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.06 }}
              >
                <MediaSlot
                  src={src}
                  kind="video"
                  index={i}
                  label={`Video ${i + 1}`}
                  onReplace={(url) => replaceVideo(i, url)}
                  onInspectVideo={(videoSrc, label) => setActiveVideo({ src: videoSrc, label })}
                />
                {i === 0 && (
                  <span
                    className="font-yellowtail"
                    style={{
                      position: "absolute",
                      left: "58%",
                      top: "20%",
                      fontSize: "clamp(26px, 4vw, 52px)",
                      lineHeight: 0.95,
                      color: "#fff8fa",
                      zIndex: 2,
                      pointerEvents: "none",
                      textShadow: "0 4px 16px rgba(59, 36, 45, 0.72)",
                    }}
                  >
                    Our Love Story ♥
                  </span>
                )}
                {i === 1 && (
                  <span
                    className="font-yellowtail"
                    style={{
                      position: "absolute",
                      left: "54%",
                      top: "20%",
                      fontSize: "clamp(26px, 4vw, 52px)",
                      lineHeight: 0.95,
                      color: "#fff8fa",
                      zIndex: 2,
                      pointerEvents: "none",
                      textShadow: "0 4px 16px rgba(59, 36, 45, 0.72)",
                    }}
                  >
                    Every Little
                    <br />
                    Moment ✦
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BONUS EXTENDED REELS */}
      {extraReels.length > 0 && (
        <section style={{ padding: "76px 0 16px" }}>
          <RevealBlock>
            <div style={{ padding: "0 6vw", marginBottom: 10 }}>
              <span className="cute-pill" style={{ marginBottom: 12 }}>
                More Memories · Full Clips ♥
              </span>
              <h3
                className="font-italiana"
                style={{ fontSize: "clamp(30px, 4.5vw, 50px)", margin: 0, color: "var(--fg)" }}
              >
                Unedited Moments
              </h3>
            </div>
          </RevealBlock>
          <div className="spotlight-row">
            {extraReels.map((reel, idx) => (
              <motion.div
                key={reel.src + idx}
                className="spotlight-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                style={{ position: "relative" }}
              >
                <MediaSlot
                  src={reel.src}
                  kind="video"
                  index={idx}
                  label={reel.title}
                  onReplace={(url) => replaceExtraReel(idx, url)}
                  onInspectVideo={(videoSrc, label) => setActiveVideo({ src: videoSrc, label })}
                />
                <span
                  className="font-sue-ellen"
                  style={{
                    position: "absolute",
                    left: 12,
                    bottom: 12,
                    zIndex: 4,
                    fontSize: 22,
                    lineHeight: 1.1,
                    color: "var(--fg)",
                    background: "rgba(255, 248, 245, 0.88)",
                    border: "1px solid rgba(240, 140, 168, 0.4)",
                    backdropFilter: "blur(8px)",
                    padding: "4px 14px",
                    borderRadius: 999,
                    pointerEvents: "none",
                  }}
                >
                  {reel.title} ♥
                </span>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* 11 · WHAT'S NEXT */}
      <section id="next" className="next-grid">
        <div className="vinyl-wrap">
          <motion.div
            className="vinyl-disc"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="polaroid"
            style={{ left: "8%", top: 0 }}
            initial={{ rotate: -8, opacity: 0, y: 20 }}
            whileInView={{ rotate: -8, opacity: 1, y: 0 }}
            whileHover={{ rotate: -2, scale: 1.04, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <span className="washi-tape" style={{ left: "34%", top: -12, width: 72, height: 20, transform: "rotate(-4deg)" }} />
            <div className="in">
              <MediaSlot
                src={photos[2]}
                kind="image"
                index={2}
                label="Polaroid 1"
                onReplace={(url) => replacePhoto(2, url)}
              />
            </div>
          </motion.div>

          <motion.div
            className="polaroid"
            style={{ left: "28%", top: "26%" }}
            initial={{ rotate: 5, opacity: 0, y: 20 }}
            whileInView={{ rotate: 5, opacity: 1, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.08 }}
          >
            <span className="washi-tape butter" style={{ left: "36%", top: -12, width: 72, height: 20, transform: "rotate(5deg)" }} />
            <div className="in">
              <MediaSlot
                src={photos[3]}
                kind="image"
                index={3}
                label="Polaroid 2"
                onReplace={(url) => replacePhoto(3, url)}
              />
            </div>
          </motion.div>

          <motion.div
            className="polaroid"
            style={{ left: "12%", top: "56%" }}
            initial={{ rotate: -4, opacity: 0, y: 20 }}
            whileInView={{ rotate: -4, opacity: 1, y: 0 }}
            whileHover={{ rotate: 1, scale: 1.04, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.16 }}
          >
            <span className="washi-tape" style={{ left: "34%", top: -12, width: 72, height: 20, transform: "rotate(-2deg)" }} />
            <div className="in">
              <MediaSlot
                src={photos[4]}
                kind="image"
                index={4}
                label="Polaroid 3"
                onReplace={(url) => replacePhoto(4, url)}
              />
            </div>
          </motion.div>
        </div>

        <RevealBlock>
          <div>
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              11 · Forever To Go ♥
            </span>
            <h2
              className="font-sue-ellen"
              style={{
                fontSize: "clamp(52px, 7.5vw, 100px)",
                lineHeight: 1.15,
                margin: 0,
                color: "var(--fg)",
              }}
            >
              Soooo, what’s next for us?
            </h2>
            <motion.button
              type="button"
              className="tap-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleFinalTap}
            >
              TAP FOR A WISH ♥
            </motion.button>
            <div style={{ minHeight: 62 }}>
              <AnimatePresence mode="wait">
                {finalRevealed && (
                  <motion.p
                    key={confettiKey}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="font-great-vibes"
                    style={{
                      fontSize: "clamp(34px, 4vw, 46px)",
                      margin: 0,
                      color: "var(--accent2)",
                    }}
                  >
                    {initialData.finalRevealMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealBlock>
      </section>

      <footer
        style={{
          textAlign: "center",
          color: "var(--fg-soft)",
          padding: "46px 18px 74px",
          fontSize: 15,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 24px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.85)",
            border: "1px solid rgba(240, 140, 168, 0.3)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span>
            Made with love by {initialData.him} · Happy 18th Birthday {initialData.her}
          </span>
          <span style={{ color: "var(--accent2)" }}>♥</span>
        </div>
      </footer>

      {/* Floating Back-to-Top Cute Pill */}
      <AnimatePresence>
        {showBackTop && (
          <motion.a
            href="#top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            style={{
              position: "fixed",
              right: 20,
              bottom: 20,
              zIndex: 45,
              textDecoration: "none",
              padding: "9px 16px",
              borderRadius: 999,
              background: "rgba(255, 248, 245, 0.92)",
              border: "1px solid rgba(240, 140, 168, 0.45)",
              boxShadow: "0 10px 26px rgba(176, 86, 114, 0.2)",
              backdropFilter: "blur(10px)",
              color: "var(--accent2)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            ↑ Top ♥
          </motion.a>
        )}
      </AnimatePresence>
    </main>
  );
}
