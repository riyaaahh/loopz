"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LOVE_MAG_DATA, type LoveMagConfig } from "@/data/loveMag";
import { BgMusicPlayer } from "./BgMusicPlayer";
import { ConfettiBurst } from "./ConfettiBurst";
import {
  ScallopDivider,
  SparkleCursorTrail,
} from "./CuteSurprises";
import { MediaLightbox } from "./MediaLightbox";
import { MediaSlot } from "./MediaSlot";
import {
  RevealBlock,
  ScrollParallaxLayer,
  ScrollProgressBar,
  ScrollTimelineWrapper,
} from "./MotionPrimitives";
import { PinboardScrollSlider } from "./PinboardScrollSlider";
import { ScrollAeroplane } from "./ScrollAeroplane";
import { VideoPinboardScrollSlider } from "./VideoPinboardScrollSlider";

const VIDEO_PILL_STYLES = [
  { bg: "rgba(255, 245, 248, 0.94)", border: "rgba(226, 152, 174, 0.48)", color: "#c94b72" },
  { bg: "rgba(239, 246, 236, 0.94)", border: "rgba(92, 130, 102, 0.42)", color: "#4e7558" },
  { bg: "rgba(255, 247, 229, 0.94)", border: "rgba(200, 141, 50, 0.42)", color: "#9c6a1c" },
  { bg: "rgba(244, 239, 253, 0.94)", border: "rgba(124, 94, 176, 0.42)", color: "#7253a6" },
];

export function LoveMagPage({ initialData = LOVE_MAG_DATA }: { initialData?: LoveMagConfig }) {
  const [photos, setPhotos] = useState<string[]>(initialData.photos);
  const [videos, setVideos] = useState<string[]>(initialData.videos);
  const [extraReels, setExtraReels] = useState(initialData.extraReels);
  const [throwbackPhoto, setThrowbackPhoto] = useState<string>(initialData.throwbackPhoto);
  const [childhoodPhoto, setChildhoodPhoto] = useState<string>(initialData.childhoodPhoto);

  const [showMetSecret, setShowMetSecret] = useState(false);
  const [showChildhoodNote, setShowChildhoodNote] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{ src: string; label: string } | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const handleOpenLetter = () => {
    setLetterOpen(true);
    setConfettiKey((k) => k + 1);
  };

  const renderLetterParagraph = (paragraph: string, idx: number) => {
    const highlight = initialData.letterHighlight;
    const paraStyle = {
      maxWidth: 880,
      margin: "0 auto 24px",
      textAlign: "left" as const,
      fontSize: "clamp(26px, 3.6vw, 42px)",
      lineHeight: 1.55,
      color: "var(--fg)",
      whiteSpace: "pre-line" as const,
    };

    if (!highlight || !paragraph.includes(highlight)) {
      return (
        <p key={idx} className="font-sue-ellen" style={paraStyle}>
          {paragraph}
        </p>
      );
    }

    const parts = paragraph.split(highlight);
    return (
      <p key={idx} className="font-sue-ellen" style={paraStyle}>
        {parts[0]}
        <motion.span
          initial={{ scale: 0.94, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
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
    );
  };

  return (
    <main id="top">
      <ScrollProgressBar />
      <ScrollAeroplane />
      <SparkleCursorTrail />
      <BgMusicPlayer />
      <ConfettiBurst burstKey={confettiKey} />
      <MediaLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />

      {/* HERO COVER (FULL-SCREEN WITH SMOOTH CINEMATIC ANIMATIONS) */}
      <section className="hero-section">
        <div className="hero-bg">
          <div style={{ position: "absolute", inset: 0 }}>
            <MediaSlot
              src={photos[0]}
              kind="image"
              index={0}
              label={`${initialData.her} & ${initialData.him}`}
              objectPosition="center 55%"
              hideReplaceBadge
              onReplace={(url) => replacePhoto(0, url)}
            />
          </div>
        </div>

        <div className="hero-sh" />

        {/* Ambient Warm Rose & Buttercream Halo */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 52% 24%, rgba(255, 224, 178, 0.2), transparent 48%), radial-gradient(circle at 50% 85%, rgba(255, 182, 206, 0.26), transparent 54%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Soft Floating Bokeh Light Motes */}
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
        >
          {[
            { left: "14%", top: "76%", size: 8, dur: 9, delay: 0, color: "rgba(255, 206, 222, 0.65)" },
            { left: "28%", top: "82%", size: 6, dur: 11, delay: 1.2, color: "rgba(255, 232, 180, 0.6)" },
            { left: "44%", top: "72%", size: 7, dur: 10, delay: 0.6, color: "rgba(255, 206, 222, 0.55)" },
            { left: "66%", top: "80%", size: 9, dur: 12, delay: 1.8, color: "rgba(255, 232, 180, 0.6)" },
            { left: "82%", top: "74%", size: 6, dur: 9.5, delay: 0.9, color: "rgba(210, 234, 206, 0.65)" },
          ].map((orb, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.75, 0], y: -110 }}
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
                boxShadow: `0 0 16px ${orb.color}`,
              }}
            />
          ))}
        </div>

        {/* Top Bar */}
        <header className="hero-topbar">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-italiana"
            style={{
              fontSize: "clamp(20px, 2.5vw, 34px)",
              margin: 0,
              lineHeight: 1,
              color: "#fff8fa",
              background: "rgba(255, 240, 245, 0.18)",
              border: "1px solid rgba(255, 224, 234, 0.42)",
              backdropFilter: "blur(12px)",
              padding: "9px 18px",
              borderRadius: 999,
              boxShadow: "0 8px 24px rgba(46, 20, 32, 0.22)",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>For {initialData.her}</span>
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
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
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#fff6f9",
              background: "rgba(255, 240, 245, 0.16)",
              border: "1px solid rgba(255, 224, 234, 0.38)",
              backdropFilter: "blur(12px)",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            {initialData.subtitleTag} ✦
          </motion.span>
        </header>

        {/* Smooth Centered Display Title */}
        <div className="hero-center">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <motion.h1
              className="font-italiana"
              aria-label={heroTitleText}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                margin: 0,
                color: "#fffaf8",
                fontSize: "clamp(36px, 6.4vw, 92px)",
                lineHeight: 1,
                textAlign: "center",
                whiteSpace: "nowrap",
                textShadow: "0 8px 34px rgba(46, 20, 32, 0.58)",
              }}
            >
              {heroTitleText.split("").map((char, idx) => {
                const isHighlight = /\d/.test(char);
                return (
                  <span
                    key={`${char}-${idx}`}
                    style={{
                      display: "inline-block",
                      minWidth: char === " " ? "0.28em" : undefined,
                      color: isHighlight ? "#ffb8cd" : undefined,
                      textShadow: isHighlight
                        ? "0 0 28px rgba(255, 184, 205, 0.82)"
                        : undefined,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                );
              })}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-great-vibes"
              style={{
                margin: "6px 0 0",
                fontSize: "clamp(30px, 4vw, 48px)",
                color: "#ffd6e3",
                textShadow: "0 4px 18px rgba(46, 20, 32, 0.65)",
              }}
            >
              {initialData.her} ♥
            </motion.p>
          </div>
        </div>
      </section>

      {/* TINY US (CHILDHOOD NOSTALGIA — RIGHT AFTER HERO) */}
      <section id="childhood" className="childhood-grid">
        <RevealBlock x={-24} y={20} scale={0.95}>
          <ScrollParallaxLayer yRange={[6, -6]} rotateRange={[-2.5, 1]}>
            <div className="childhood-polaroid-wrap" style={{ marginTop: 12 }}>
            <motion.span
              className="font-gochi"
              initial={{ rotate: 6, scale: 0.9, opacity: 0 }}
              whileInView={{ rotate: 5, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{
                position: "absolute",
                right: "-5%",
                top: "-5%",
                zIndex: 6,
                background: "#fff4f7",
                color: "var(--accent2)",
                border: "1.5px solid rgba(240, 140, 168, 0.45)",
                padding: "8px 20px 10px",
                fontSize: "clamp(22px, 2.6vw, 30px)",
                lineHeight: 1,
                borderRadius: 12,
                boxShadow: "0 10px 26px rgba(176, 86, 114, 0.18)",
                pointerEvents: "none",
              }}
            >
              tiny us ♥
            </motion.span>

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
              initial={{ rotate: -3.5 }}
              whileInView={{ rotate: -2 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 210, damping: 18 }}
            >
              <span className="washi-tape left" />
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
                  bottom: 14,
                  left: 0,
                  right: 0,
                  padding: "0 14px",
                  margin: 0,
                  textAlign: "center",
                  color: "var(--fg)",
                  fontSize: "clamp(20px, 1.9vw, 24px)",
                  lineHeight: 1.05,
                }}
              >
                {initialData.childhoodCaption}
              </p>
            </motion.div>
          </div>
          </ScrollParallaxLayer>
        </RevealBlock>

        <RevealBlock x={26} y={14} delay={0.1}>
          <div style={{ textAlign: "left" }}>
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              ✦ Before We Even Knew ♥
            </span>
            <h2
              className="font-italiana"
              style={{
                fontSize: "clamp(44px, 7vw, 86px)",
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

      {/* 00 · SCROLL-TRIGGERED PINBOARD SLIDER */}
      <PinboardScrollSlider photos={photos} onReplacePhoto={replacePhoto} />

      <ScallopDivider label="chapter one" />

      {/* 01 · HOW WE MET */}
      <section id="met" className="met-grid">
        <RevealBlock x={-28} y={14}>
          <div>
            <span className="cute-pill" style={{ marginBottom: 14 }}>
              01 · Classroom Talks &amp; Flowers 🌸
            </span>
            <h2
              className="font-pixel"
              style={{
                fontWeight: 500,
                fontSize: "clamp(44px, 6.4vw, 86px)",
                lineHeight: 1.08,
                margin: "0 0 24px",
                color: "var(--accent2)",
              }}
            >
              “class talks
              <br />
              &amp; flowers.”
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

        <RevealBlock x={28} y={14} delay={0.1}>
          <div>
            <ScrollParallaxLayer yRange={[24, -22]} rotateRange={[2.2, -1]}>
              <motion.div
                className="cut-frame"
                initial={{ rotate: 1.5 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <span
                  className="washi-tape left"
                  style={{ left: "50%", top: -14, transform: "translateX(-50%) rotate(-3deg)" }}
                />
                <MediaSlot
                  src={extraReels[4]?.src || "/videos/reel-5.mp4"}
                  kind="video"
                  index={4}
                  label="How we met"
                  hideControls
                  hideReplaceBadge
                  onReplace={(url) => replaceExtraReel(4, url)}
                />
              </motion.div>
            </ScrollParallaxLayer>
          </div>
        </RevealBlock>
      </section>

      {/* 02 · WHO'S THAT GIRL */}
      <section id="girl" className="who-grid">
        <RevealBlock x={-28} y={18}>
          <ScrollParallaxLayer yRange={[24, -22]} rotateRange={[-2.5, 1.5]}>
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
                us two ♥
              </span>
              <div className="in">
                <MediaSlot
                  src={extraReels[0]?.src || "/videos/reel-1.mp4"}
                  kind="video"
                  index={0}
                  label="Us Two"
                  hideControls
                  hideReplaceBadge
                  onReplace={(url) => replaceExtraReel(0, url)}
                />
              </div>
            </motion.div>
          </ScrollParallaxLayer>
        </RevealBlock>

        <RevealBlock x={28} y={14} delay={0.1}>
          <div>
            <div style={{ textAlign: "right", marginBottom: 10 }}>
              <span className="cute-pill">02 · Sharing Everything ♥</span>
            </div>
            <h2
              className="font-inter-black"
              style={{
                fontWeight: 900,
                fontSize: "clamp(48px, 7.2vw, 108px)",
                lineHeight: 0.96,
                textTransform: "uppercase",
                textAlign: "right",
                letterSpacing: "-0.03em",
                color: "var(--fg)",
                margin: 0,
              }}
            >
              Just
              <small
                style={{
                  display: "block",
                  fontSize: "0.52em",
                  color: "var(--fg-soft)",
                  marginTop: 4,
                }}
              >
                the two of
              </small>
            </h2>
            <span
              className="font-gochi"
              style={{
                display: "block",
                fontSize: "clamp(84px, 13vw, 175px)",
                lineHeight: 0.95,
                color: "var(--accent2)",
                textAlign: "right",
                margin: "8px 0 20px",
                textShadow: "0 8px 24px rgba(211, 93, 130, 0.18)",
              }}
            >
              US
              <span
                aria-hidden="true"
                style={{
                  fontSize: "0.42em",
                  verticalAlign: "middle",
                  marginLeft: 10,
                }}
              >
                ♥
              </span>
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
        <RevealBlock x={-26} y={18} scale={0.94}>
          <ScrollParallaxLayer yRange={[22, -20]} scaleRange={[0.96, 1.03]}>
            <div>
              <motion.div
                className="circ-frame bw"
                whileHover={{ scale: 1.03, rotate: 2 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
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
                  src={videos[7] || "/videos/video-8.mp4"}
                  kind="video"
                  index={7}
                  label="Cutest Duo"
                  hideControls
                  hideReplaceBadge
                  onReplace={(url) => replaceVideo(7, url)}
                />
              </motion.div>
            </div>
          </ScrollParallaxLayer>
        </RevealBlock>

        <RevealBlock x={26} y={14} delay={0.1}>
          <div>
            <div style={{ marginBottom: 10 }}>
              <span className="cute-pill sage">03 · Calm &amp; Chaos ✦</span>
            </div>
            <h2
              className="font-inter-black"
              style={{
                fontWeight: 900,
                fontSize: "clamp(52px, 8vw, 118px)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                textAlign: "left",
                letterSpacing: "-0.03em",
                color: "var(--fg)",
                margin: 0,
              }}
            >
              The
              <small style={{ display: "block", fontSize: "0.58em", color: "var(--fg-soft)" }}>
                cutest
              </small>
            </h2>
            <span
              className="font-gochi"
              style={{
                display: "block",
                fontSize: "clamp(84px, 13vw, 175px)",
                lineHeight: 0.95,
                color: "var(--sage)",
                textAlign: "left",
                margin: "8px 0 20px",
                textShadow: "0 8px 24px rgba(92, 130, 102, 0.2)",
              }}
            >
              DUO!
            </span>
            <div className="soft-story-card sage">
              <p style={{ textAlign: "justify", margin: 0, color: "var(--fg-soft)" }}>
                {initialData.boyBio}
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 08 · FROM THEN, 'TILL NOW */}
      <section id="then" style={{ textAlign: "center", padding: "70px 6vw 0" }}>
        <RevealBlock>
          <span className="cute-pill sage" style={{ marginBottom: 14 }}>
            08 · Our Timeline ✦
          </span>
          <div className="font-sue-ellen" style={{ fontSize: 38, color: "var(--fg-soft)" }}>
            How lucky are we
          </div>
          <h2
            className="font-italiana"
            style={{
              fontSize: "clamp(40px, 7.5vw, 96px)",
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
              fontSize: "clamp(68px, 13vw, 170px)",
              margin: 0,
              fontWeight: 400,
              color: "var(--accent2)",
            }}
          >
            ’Till now
          </h3>
        </RevealBlock>

        <RevealBlock y={28} scale={0.95} delay={0.08}>
          <ScrollParallaxLayer yRange={[20, -18]}>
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
          </ScrollParallaxLayer>
        </RevealBlock>

        <ScrollTimelineWrapper>
          {initialData.timeline.map((item, idx) => (
            <RevealBlock key={item.date} x={idx % 2 === 0 ? -24 : 24} y={16} delay={idx * 0.06}>
              <motion.div whileHover={{ x: 4 }} className="timeline-item">
                <motion.span
                  className="timeline-dot"
                  aria-hidden="true"
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 280, damping: 16, delay: idx * 0.06 }}
                >
                  ♥
                </motion.span>
                <div
                  className="font-sue-ellen"
                  style={{ fontSize: 30, lineHeight: 1.25, color: "var(--fg)" }}
                >
                  <b style={{ color: "var(--accent2)", fontWeight: 400 }}>{item.date}</b>
                  <br />
                  {item.text}
                </div>
              </motion.div>
            </RevealBlock>
          ))}
        </ScrollTimelineWrapper>
      </section>

      <ScallopDivider label="for you" />

      {/* 09 · FROM ME TO YOU (INTERACTIVE SEALED LOVE ENVELOPE) */}
      <section id="letter" style={{ padding: "76px 6vw 40px", textAlign: "center" }}>
        <RevealBlock y={24} scale={0.96}>
          <span className="cute-pill" style={{ marginBottom: 14 }}>
            09 · A Love Letter For You ♥
          </span>
          <h2
            className="font-sue-ellen"
            style={{
              fontSize: "clamp(54px, 10vw, 138px)",
              lineHeight: 1,
              letterSpacing: "0.06em",
              margin: "0 0 36px",
              fontWeight: 400,
              color: "var(--fg)",
            }}
          >
            FROM ME TO YOU
          </h2>
        </RevealBlock>

        <RevealBlock y={28} scale={0.95} delay={0.08}>
          <div className="envelope-stage">
          <AnimatePresence mode="wait">
            {!letterOpen ? (
              <motion.div
                key="sealed-envelope"
                className="envelope-closed"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, y: -16 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                onClick={handleOpenLetter}
              >
                <div className="envelope-flap" />
                <motion.div
                  className="wax-seal"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ position: "relative", zIndex: 2, marginTop: 26 }}
                >
                  ♥
                </motion.div>
                <p
                  className="font-great-vibes"
                  style={{
                    fontSize: "clamp(32px, 4.5vw, 44px)",
                    color: "var(--accent2)",
                    margin: "10px 0 6px",
                  }}
                >
                  For {initialData.her}
                </p>
                <p
                  className="font-sue-ellen"
                  style={{ fontSize: 26, color: "var(--fg-soft)", margin: 0 }}
                >
                  Tap the wax seal to open your birthday letter ✨
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                className="letter-card"
                initial={{ opacity: 0, y: 36, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
              >
                <div className="wax-seal" style={{ marginTop: -62 }}>
                  ♥
                </div>
                {initialData.letterParagraphs.map((para, idx) => renderLetterParagraph(para, idx))}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 12,
                    marginTop: 24,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLetterOpen(false)}
                    style={{
                      background: "#fff0f4",
                      color: "var(--accent2)",
                      border: "1px solid rgba(240, 140, 168, 0.4)",
                      borderRadius: 999,
                      padding: "6px 16px",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    Fold envelope ↺
                  </button>
                  <p
                    className="font-great-vibes"
                    style={{
                      fontSize: "clamp(34px, 4vw, 48px)",
                      color: "var(--accent2)",
                      margin: 0,
                    }}
                  >
                    — {initialData.him} ♥
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </RevealBlock>
      </section>

      <RevealBlock y={20} scale={0.96}>
        <div style={{ textAlign: "center", padding: "36px 18px 66px" }}>
          <p
            className="font-sue-ellen"
            style={{
              display: "inline-block",
              fontSize: "clamp(28px, 4.6vw, 56px)",
              margin: 0,
              padding: "10px 34px",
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

      {/* 10 · VIDEO DUMP + UNEDITED MOMENTS (GRADIENT SHOWCASE BAND) */}
      <div className="video-showcase-band">
        <VideoPinboardScrollSlider
          videos={videos}
          onReplaceVideo={replaceVideo}
          onInspectVideo={(videoSrc, label) => setActiveVideo({ src: videoSrc, label })}
        />

        {/* BONUS EXTENDED REELS (NEAT 3x2 AUTOPLAYING GRID) */}
        {extraReels.length > 0 && (
          <section style={{ padding: "64px 0 12px" }}>
            <RevealBlock>
              <div style={{ textAlign: "center", padding: "0 6vw", marginBottom: 28 }}>
                <span className="cute-pill sage" style={{ marginBottom: 12 }}>
                  More Memories · Autoplaying Reels ♥
                </span>
                <h3
                  className="font-italiana"
                  style={{ fontSize: "clamp(30px, 4.5vw, 52px)", margin: 0, color: "var(--fg)" }}
                >
                  Unedited Moments
                </h3>
              </div>
            </RevealBlock>
            <div className="reels-grid">
              {extraReels.map((reel, idx) => {
                const pillStyle = VIDEO_PILL_STYLES[idx % VIDEO_PILL_STYLES.length];
                return (
                  <motion.div
                    key={reel.src + idx}
                    className="reel-card"
                    initial={{ opacity: 0, y: 26, x: idx % 2 === 0 ? -12 : 12, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: (idx % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -5 }}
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
                        fontSize: 21,
                        lineHeight: 1.1,
                        color: pillStyle.color,
                        background: pillStyle.bg,
                        border: `1px solid ${pillStyle.border}`,
                        backdropFilter: "blur(8px)",
                        padding: "4px 14px",
                        borderRadius: 999,
                        pointerEvents: "none",
                      }}
                    >
                      {reel.title} ♥
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      <footer
        style={{
          textAlign: "center",
          color: "var(--fg-soft)",
          padding: "40px 18px 74px",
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
            background: "rgba(255, 255, 255, 0.88)",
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
              background: "rgba(255, 248, 245, 0.94)",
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
