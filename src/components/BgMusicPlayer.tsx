"use client";

import { motion } from "framer-motion";
import { Music, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const START_AT_SECONDS = 54;

export function BgMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const hasStartedPlaybackRef = useRef(false);
  const playInFlightRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [blockedByPolicy, setBlockedByPolicy] = useState(false);

  const ensureStartOffset = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasStartedPlaybackRef.current) return;
    if (audio.readyState >= 1) {
      try {
        if (Math.abs(audio.currentTime - START_AT_SECONDS) > 0.75) {
          audio.currentTime = START_AT_SECONDS;
        }
      } catch {
        // Wait for metadata before seeking
      }
    }
  }, []);

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;

    // Sync state immediately if native HTML autoPlay already started before hydration
    if (!audio.paused) {
      ensureStartOffset();
      hasStartedPlaybackRef.current = true;
      setBlockedByPolicy(false);
      setIsPlaying(true);
      return;
    }

    if (playInFlightRef.current) return;

    ensureStartOffset();
    audio.muted = false;
    audio.volume = 0.45;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playInFlightRef.current = true;
      playPromise
        .then(() => {
          playInFlightRef.current = false;
          ensureStartOffset();
          hasStartedPlaybackRef.current = true;
          setBlockedByPolicy(false);
          setIsPlaying(true);
        })
        .catch((err: unknown) => {
          playInFlightRef.current = false;
          if (err instanceof DOMException && err.name === "NotAllowedError") {
            setBlockedByPolicy(true);
          }
        });
    }
  }, [ensureStartOffset]);

  useEffect(() => {
    attemptPlay();
    const retryShort = window.setTimeout(attemptPlay, 150);

    const handleUnlock = () => {
      if (!userPausedRef.current && audioRef.current?.paused) {
        attemptPlay();
      }
    };

    const opts: AddEventListenerOptions = { passive: true, capture: true };
    window.addEventListener("pointerdown", handleUnlock, opts);
    window.addEventListener("pointerup", handleUnlock, opts);
    window.addEventListener("mousedown", handleUnlock, opts);
    window.addEventListener("mouseup", handleUnlock, opts);
    window.addEventListener("click", handleUnlock, opts);
    window.addEventListener("touchstart", handleUnlock, opts);
    window.addEventListener("touchend", handleUnlock, opts);
    window.addEventListener("keydown", handleUnlock, opts);

    return () => {
      window.clearTimeout(retryShort);
      window.removeEventListener("pointerdown", handleUnlock, opts);
      window.removeEventListener("pointerup", handleUnlock, opts);
      window.removeEventListener("mousedown", handleUnlock, opts);
      window.removeEventListener("mouseup", handleUnlock, opts);
      window.removeEventListener("click", handleUnlock, opts);
      window.removeEventListener("touchstart", handleUnlock, opts);
      window.removeEventListener("touchend", handleUnlock, opts);
      window.removeEventListener("keydown", handleUnlock, opts);
    };
  }, [attemptPlay]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      ensureStartOffset();
      audio.muted = false;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => {
          ensureStartOffset();
          hasStartedPlaybackRef.current = true;
          setBlockedByPolicy(false);
          setIsPlaying(true);
        })
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/bg-music.mp3#t=54"
        autoPlay
        preload="auto"
        onLoadedMetadata={() => {
          ensureStartOffset();
          attemptPlay();
        }}
        onLoadedData={() => {
          ensureStartOffset();
          attemptPlay();
        }}
        onCanPlay={() => {
          ensureStartOffset();
          attemptPlay();
        }}
        onEnded={(e) => {
          e.currentTarget.currentTime = START_AT_SECONDS;
          if (!userPausedRef.current) {
            e.currentTarget.play().catch(() => {});
          }
        }}
        onPlay={() => {
          ensureStartOffset();
          hasStartedPlaybackRef.current = true;
          setBlockedByPolicy(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
      />

      <motion.button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        initial={{ opacity: 0, y: 14 }}
        animate={
          blockedByPolicy && !isPlaying
            ? { opacity: 1, y: 0, scale: [1, 1.04, 1] }
            : { opacity: 1, y: 0, scale: 1 }
        }
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={
          blockedByPolicy && !isPlaying
            ? {
                opacity: { duration: 0.45, delay: 0.35 },
                y: { duration: 0.45, delay: 0.35 },
                scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              }
            : { duration: 0.45, delay: 0.35 }
        }
        style={{
          position: "fixed",
          left: 20,
          bottom: 68,
          zIndex: 46,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 15px 8px 9px",
          borderRadius: 999,
          background: isPlaying
            ? "linear-gradient(135deg, rgba(255, 253, 249, 0.95), rgba(234, 242, 231, 0.94))"
            : "rgba(255, 253, 249, 0.94)",
          border: isPlaying
            ? "1.5px solid rgba(92, 130, 102, 0.45)"
            : "1.5px solid rgba(226, 152, 174, 0.48)",
          boxShadow: "0 10px 26px rgba(82, 42, 58, 0.16)",
          backdropFilter: "blur(12px)",
          cursor: "pointer",
          color: "var(--fg)",
        }}
      >
        <motion.span
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 4, repeat: Infinity, ease: "linear" }
              : { duration: 0.3 }
          }
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: isPlaying
              ? "linear-gradient(135deg, #749c7e, #5c8266)"
              : "linear-gradient(135deg, #e87a9a, #c94b72)",
            color: "#fff",
            boxShadow: "0 3px 10px rgba(82, 42, 58, 0.16)",
            flexShrink: 0,
          }}
        >
          <Music size={13} />
        </motion.span>

        <span
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            lineHeight: 1.15,
            textAlign: "left",
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: isPlaying ? "var(--sage)" : "var(--accent2)",
            }}
          >
            {isPlaying
              ? "Aeroplane · Playing ♥"
              : blockedByPolicy
                ? "Tap Anywhere for Music ♪"
                : "Tap for Music ♪"}
          </span>
          {isPlaying && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "flex-end",
                gap: 2,
                height: 8,
                marginTop: 3,
              }}
              aria-hidden="true"
            >
              {[0, 0.2, 0.4, 0.15].map((delay, i) => (
                <motion.span
                  key={i}
                  animate={{ height: ["3px", "8px", "3px"] }}
                  transition={{
                    duration: 0.75,
                    delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    width: 2.5,
                    borderRadius: 99,
                    background: "var(--sage)",
                    display: "block",
                  }}
                />
              ))}
            </span>
          )}
        </span>

        <span
          style={{
            color: isPlaying ? "var(--sage)" : "var(--accent2)",
            display: "grid",
            placeItems: "center",
            marginLeft: 2,
          }}
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
        </span>
      </motion.button>
    </>
  );
}
