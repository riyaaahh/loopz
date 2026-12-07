"use client";

import { Heart, Maximize2, Upload, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";

interface MediaSlotProps {
  src: string;
  kind: "image" | "video";
  index: number;
  label: string;
  onReplace: (objectUrl: string) => void;
  onInspectVideo?: (src: string, label: string) => void;
  className?: string;
  objectPosition?: string;
  hideReplaceBadge?: boolean;
  hideControls?: boolean;
}

export function MediaSlot({
  src,
  kind,
  index,
  label,
  onReplace,
  onInspectVideo,
  className = "",
  objectPosition,
  hideReplaceBadge = false,
  hideControls = false,
}: MediaSlotProps) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [shouldAttachSrc, setShouldAttachSrc] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const inViewRef = useRef<boolean>(false);
  const isMutedRef = useRef<boolean>(true);

  const hasError = Boolean(src) && erroredSrc === src;
  const showMedia = Boolean(src) && !hasError;
  const isVideoReady = kind === "video" && readySrc === src;

  useEffect(() => {
    isMutedRef.current = isMuted;
    const vid = videoRef.current;
    if (kind !== "video" || !showMedia || !vid) return;
    vid.defaultMuted = true;
    vid.muted = isMuted;
    if (isMuted) {
      vid.setAttribute("muted", "");
    } else {
      vid.removeAttribute("muted");
    }
  }, [kind, showMedia, isMuted, src]);

  const tryPlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || kind !== "video" || !showMedia || !inViewRef.current) return;

    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.loop = true;

    if (isMutedRef.current) {
      vid.muted = true;
      vid.setAttribute("muted", "");
    }

    if (vid.paused) {
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err: unknown) => {
          const name = err instanceof DOMException ? err.name : "";
          // Fall back to muted autoplay so motion never stalls if unmuted play was blocked
          if (name === "NotAllowedError" || !vid.muted) {
            vid.muted = true;
            vid.setAttribute("muted", "");
            isMutedRef.current = true;
            setIsMuted(true);
            vid.play().catch(() => {});
          }
        });
      }
    }
  }, [kind, showMedia]);

  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el) {
      el.defaultMuted = true;
      el.muted = isMutedRef.current;
      el.playsInline = true;
      el.loop = true;
      if (isMutedRef.current) {
        el.setAttribute("muted", "");
      }
      el.setAttribute("playsinline", "");
      el.setAttribute("webkit-playsinline", "");
    }
  }, []);

  useEffect(() => {
    if (kind !== "video" || !showMedia || !containerRef.current) return;

    // 1. Pre-attach src shortly before scrolling into view (both vertically & horizontally)
    //    so Chrome never fires 19 competing HTTP range downloads on first paint.
    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldAttachSrc(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "1100px 850px", threshold: 0 }
    );

    // 2. Play only videos near/inside the active viewport so GPU decoders stay lag-free.
    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            setShouldAttachSrc(true);
            tryPlay();
          } else if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        }
      },
      { rootMargin: "120px 160px", threshold: 0.08 }
    );

    loadObserver.observe(containerRef.current);
    playObserver.observe(containerRef.current);

    const handleResume = () => {
      if (!document.hidden && inViewRef.current) {
        tryPlay();
      }
    };

    document.addEventListener("visibilitychange", handleResume);
    window.addEventListener("focus", handleResume);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
      document.removeEventListener("visibilitychange", handleResume);
      window.removeEventListener("focus", handleResume);
    };
  }, [kind, showMedia, src, tryPlay]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setErroredSrc(null);
    setReadySrc(null);
    setShouldAttachSrc(true);
    onReplace(url);
  };

  const controlButtonStyle = {
    background: "rgba(255, 249, 247, 0.94)",
    color: "#3b242d",
    border: "1px solid rgba(240, 140, 168, 0.45)",
    borderRadius: 999,
    width: 32,
    height: 32,
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(176, 86, 114, 0.16)",
  } as const;

  return (
    <div
      ref={containerRef}
      className={`ph ${className}`}
      style={hideReplaceBadge ? { cursor: "default" } : undefined}
      onClick={() => {
        if (kind === "video" && showMedia) {
          inViewRef.current = true;
          setShouldAttachSrc(true);
          tryPlay();
        } else if (!hideReplaceBadge) {
          inputRef.current?.click();
        }
      }}
    >
      {showMedia ? (
        kind === "video" ? (
          <>
            {!isVideoReady && <div className="ph-shimmer" aria-hidden="true" />}
            <video
              ref={attachVideoRef}
              src={shouldAttachSrc ? src : undefined}
              autoPlay={shouldAttachSrc}
              muted={isMuted}
              loop
              playsInline
              disablePictureInPicture
              disableRemotePlayback
              preload={shouldAttachSrc ? "auto" : "none"}
              style={{
                opacity: isVideoReady ? 1 : 0,
              }}
              onLoadedData={() => {
                setReadySrc(src);
                tryPlay();
              }}
              onCanPlay={() => {
                setReadySrc(src);
                tryPlay();
              }}
              onPlaying={() => setReadySrc(src)}
              onEnded={(e) => {
                e.currentTarget.currentTime = 0;
                tryPlay();
              }}
              onError={() => setErroredSrc(src)}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
                pointerEvents: "none",
                background:
                  "linear-gradient(180deg, rgba(45, 27, 34, 0.28) 0%, rgba(232, 122, 154, 0.06) 26%, rgba(255, 255, 255, 0) 52%, rgba(92, 130, 102, 0.12) 74%, rgba(38, 22, 28, 0.62) 100%)",
              }}
            />
            {!hideControls && (
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  zIndex: 5,
                  display: "flex",
                  gap: 6,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted((prev) => {
                      const next = !prev;
                      isMutedRef.current = next;
                      if (videoRef.current) {
                        videoRef.current.muted = next;
                        if (!next) {
                          videoRef.current.play().catch(() => {});
                        }
                      }
                      return next;
                    });
                  }}
                  style={controlButtonStyle}
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
                {onInspectVideo && (
                  <button
                    type="button"
                    aria-label="Expand video"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectVideo(src, label || `Memory Video ${index + 1}`);
                    }}
                    style={controlButtonStyle}
                  >
                    <Maximize2 size={14} />
                  </button>
                )}
                {!hideReplaceBadge && (
                  <button
                    type="button"
                    aria-label="Replace video"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRef.current?.click();
                    }}
                    style={controlButtonStyle}
                  >
                    <Upload size={14} />
                  </button>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={label}
              loading={hideReplaceBadge && index === 0 ? "eager" : "lazy"}
              fetchPriority={hideReplaceBadge && index === 0 ? "high" : undefined}
              decoding="async"
              onError={() => setErroredSrc(src)}
              style={objectPosition ? { objectPosition } : undefined}
            />
            {!hideReplaceBadge && <span className="ph-replace-badge">Replace ♥</span>}
          </>
        )
      ) : (
        <span className="ph-empty">
          <Heart size={18} strokeWidth={1.8} style={{ opacity: 0.75 }} />
          <span>
            ＋ Add {kind === "video" ? "clip" : "photo"} {index + 1}
          </span>
        </span>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={kind === "video" ? "video/*" : "image/*"}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
}
