/**
 * VideoCard — muted autoplay loop with:
 *   • IntersectionObserver play/pause (skipped while expanded)
 *   • Sound toggle — only one video audible globally at a time
 *   • Expand — native fullscreen → webkitEnterFullscreen (iOS) → fallback dialog
 *   • Fallback dialog preserves timestamp and sound state; Escape closes it
 */
import { useRef, useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { Maximize2, Minimize2, Volume2, VolumeX } from "lucide-react";

// ── Global single-audio manager ───────────────────────────────────────────────
let activeMute: (() => void) | null = null;

function claimAudio(muteMe: () => void) {
  if (activeMute && activeMute !== muteMe) activeMute(); // mute previous
  activeMute = muteMe;
}
function releaseAudio(muteMe: () => void) {
  if (activeMute === muteMe) activeMute = null;
}

// ── Fallback popup (when requestFullscreen unavailable) ───────────────────────
function FallbackPlayer({
  src,
  startTime,
  muted,
  onClose,
}: {
  src: string;
  startTime: number;
  muted: boolean;
  onClose: (t: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const seek = () => { v.currentTime = startTime; v.play().catch(() => {}); };
    v.addEventListener("loadedmetadata", seek);
    if (v.readyState >= 1) seek(); // already loaded
    return () => v.removeEventListener("loadedmetadata", seek);
  }, [startTime]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(ref.current?.currentTime ?? startTime);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, startTime]);

  const close = () => onClose(ref.current?.currentTime ?? startTime);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video fullscreen player"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
      onClick={close}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={e => e.stopPropagation()}
      >
        <video
          ref={ref}
          src={src}
          muted={muted}
          loop
          playsInline
          controls
          preload="metadata"
          className="w-full rounded-2xl"
        />
        <button
          onClick={close}
          aria-label="Close fullscreen player"
          className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm hover:bg-white/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Minimize2 size={18} />
        </button>
      </div>
    </div>,
    document.body
  );
}

// ── VideoCard ─────────────────────────────────────────────────────────────────
interface VideoCardProps {
  src: string;
  poster?: string;
  /** Applied to the wrapper div; inner video fills it with h-full w-full. */
  className?: string;
}

export function VideoCard({ src, poster, className = "" }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const expandedRef = useRef(false); // true → observer must not pause

  const [muted, setMuted] = useState(true);
  const [hasAudio, setHasAudio] = useState(true); // optimistic; corrected on loadedmetadata
  const [fallback, setFallback] = useState(false);

  // ── Detect audio tracks ───────────────────────────────────────────────────
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const check = () => {
      type WithAudioTracks = HTMLVideoElement & { audioTracks?: { length: number } };
      const tracks = (v as WithAudioTracks).audioTracks;
      if (tracks !== undefined) setHasAudio(tracks.length > 0);
      // If audioTracks API absent, keep optimistic true
    };
    v.addEventListener("loadedmetadata", check);
    return () => v.removeEventListener("loadedmetadata", check);
  }, []);

  // ── IntersectionObserver ──────────────────────────────────────────────────
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (expandedRef.current) return; // skip while expanded
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  // ── Reset expandedRef when native fullscreen closes ───────────────────────
  useEffect(() => {
    const onFSChange = () => {
      if (document.fullscreenElement !== videoRef.current) {
        expandedRef.current = false;
      }
    };
    document.addEventListener("fullscreenchange", onFSChange);
    document.addEventListener("webkitfullscreenchange", onFSChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFSChange);
      document.removeEventListener("webkitfullscreenchange", onFSChange);
    };
  }, []);

  // Stable mute-this callback for the global manager
  const muteThisVideo = useCallback(() => {
    if (videoRef.current) videoRef.current.muted = true;
    setMuted(true);
  }, []);

  useEffect(() => () => releaseAudio(muteThisVideo), [muteThisVideo]);

  // ── Sound handler ─────────────────────────────────────────────────────────
  const handleSound = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation();
      if ("key" in e && e.key !== "Enter" && e.key !== " ") return;
      if (!hasAudio) return;
      const v = videoRef.current;
      if (!v) return;
      if (muted) {
        claimAudio(muteThisVideo);
        v.muted = false;
        setMuted(false);
      } else {
        releaseAudio(muteThisVideo);
        v.muted = true;
        setMuted(true);
      }
    },
    [muted, hasAudio, muteThisVideo]
  );

  // ── Expand handler ────────────────────────────────────────────────────────
  const handleExpand = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation();
      if ("key" in e && e.key !== "Enter" && e.key !== " ") return;
      const v = videoRef.current;
      if (!v) return;
      expandedRef.current = true;
      if (v.requestFullscreen) {
        v.requestFullscreen().catch(() => { expandedRef.current = false; setFallback(true); });
      } else if ((v as unknown as { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen) {
        (v as unknown as { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
      } else {
        setFallback(true);
      }
    },
    []
  );

  // ── Fallback close: resume card at popup's timestamp ─────────────────────
  const closeFallback = useCallback((t: number) => {
    expandedRef.current = false;
    setFallback(false);
    const v = videoRef.current;
    if (v) { v.currentTime = t; v.play().catch(() => {}); }
  }, []);

  // Snapshot currentTime when fallback opens (captured during render that sets fallback=true)
  const startTimeSnap = useRef(0);
  const openFallback = () => {
    startTimeSnap.current = videoRef.current?.currentTime ?? 0;
    setFallback(true);
  };

  return (
    <div className={`group relative ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover"
      />

      {/* Controls: bottom-right, stop touch events reaching scroll container */}
      <div
        className="absolute bottom-2 right-2 z-10 flex gap-1.5"
        onTouchStart={e => e.stopPropagation()}
      >
        {/* Sound toggle */}
        <button
          onClick={handleSound}
          onKeyDown={handleSound}
          aria-label={muted ? "Unmute video" : "Mute video"}
          disabled={!hasAudio}
          className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Expand */}
        <button
          onClick={handleExpand}
          onKeyDown={handleExpand}
          aria-label="Expand video to fullscreen"
          className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Maximize2 size={16} />
        </button>
      </div>

      {/* Fallback dialog */}
      {fallback && (
        <FallbackPlayer
          src={src}
          startTime={startTimeSnap.current}
          muted={muted}
          onClose={closeFallback}
        />
      )}
    </div>
  );
}
