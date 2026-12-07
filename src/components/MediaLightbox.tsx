"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface MediaLightboxProps {
  video: { src: string; label: string } | null;
  onClose: () => void;
}

export function MediaLightbox({ video, onClose }: MediaLightboxProps) {
  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 70,
            background: "rgba(59, 36, 45, 0.72)",
            backdropFilter: "blur(14px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(92vw, 880px)",
              maxHeight: "88vh",
              background: "#fff8f5",
              border: "3px solid rgba(255, 255, 255, 0.95)",
              borderRadius: 28,
              boxShadow: "0 28px 70px rgba(59, 36, 45, 0.35)",
              overflow: "hidden",
              padding: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "4px 8px 12px",
              }}
            >
              <span className="cute-pill" style={{ fontSize: 11 }}>
                ♥ {video.label}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                style={{
                  background: "#ffeaf0",
                  color: "#3b242d",
                  border: "1px solid rgba(240, 140, 168, 0.45)",
                  borderRadius: 999,
                  width: 36,
                  height: 36,
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>
            <video
              src={video.src}
              controls
              autoPlay
              loop
              playsInline
              style={{
                width: "100%",
                maxHeight: "74vh",
                display: "block",
                borderRadius: 18,
                background: "#2f1b24",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
