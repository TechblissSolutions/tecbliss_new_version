import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";

interface Player {
  mute(): void;
  playVideo(): void;
  destroy(): void;
}

interface PlayerEvents {
  onReady(event: { target: Player }): void;
  onStateChange(event: { data: number }): void;
  onAutoplayBlocked(): void;
  onError(): void;
}

interface YouTubeApi {
  Player: new (iframe: HTMLIFrameElement, options: { events: PlayerEvents }) => Player;
  PlayerState: { PLAYING: number };
}

let playerApi: Promise<YouTubeApi> | undefined;

function loadPlayerApi() {
  const browser = window as Window & {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  };
  if (browser.YT?.Player) return Promise.resolve(browser.YT);

  playerApi ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement("script");
    const previousReady = browser.onYouTubeIframeAPIReady;
    const timer = window.setTimeout(fail, 10_000);

    function cleanup() {
      window.clearTimeout(timer);
      if (previousReady) browser.onYouTubeIframeAPIReady = previousReady;
      else delete browser.onYouTubeIframeAPIReady;
    }

    function fail() {
      cleanup();
      script.remove();
      reject(new Error("YouTube player could not load"));
    }

    browser.onYouTubeIframeAPIReady = () => {
      const api = browser.YT;
      if (!api?.Player) return fail();
      cleanup();
      resolve(api);
      previousReady?.();
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  }).catch((error) => {
    playerApi = undefined;
    throw error;
  });

  return playerApi;
}

interface YouTubeVideoProps {
  id: string;
  poster?: string | undefined;
  title: string;
  autoLoop?: boolean;
  loop?: boolean;
  previewOnHover?: boolean;
  className?: string;
}

const sandbox = "allow-scripts allow-same-origin allow-presentation";
const permissions = "autoplay; encrypted-media; fullscreen; picture-in-picture";
const referrerPolicy = "strict-origin-when-cross-origin";
const frameClass = "absolute inset-0 h-full w-full border-0";

function embedUrl(id: string, loop: boolean) {
  const src = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  src.searchParams.set("playsinline", "1");
  src.searchParams.set("rel", "0");
  if (loop) {
    src.searchParams.set("loop", "1");
    src.searchParams.set("playlist", id);
  }
  return src;
}

type Playback = "poster" | "starting-preview" | "preview" | "preview-unavailable" | "manual";

export function YouTubeVideo({
  id,
  poster,
  title,
  autoLoop = false,
  loop = autoLoop,
  previewOnHover = true,
  className = "",
}: YouTubeVideoProps) {
  const frame = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [playback, setPlayback] = useState<Playback>("poster");
  const reduceMotion = useReducedMotion();
  const hasPreview = playback === "starting-preview" || playback === "preview";

  const startPreview = useCallback(() => {
    setPlayback((current) => (current === "poster" ? "starting-preview" : current));
  }, []);

  const focusManualPlayer = useCallback((iframe: HTMLIFrameElement | null) => {
    iframe?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const target = frame.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const fullscreen = document.fullscreenElement;
        if (!entry || (fullscreen && target.contains(fullscreen))) return;
        if (autoLoop && !reduceMotion && entry.intersectionRatio >= 0.65) {
          startPreview();
        } else if (!entry.isIntersecting) {
          setPlayback("poster");
        } else if (autoLoop && !reduceMotion) {
          setPlayback((current) => (current === "manual" ? current : "poster"));
        }
      },
      { threshold: [0, 0.65] },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [autoLoop, reduceMotion, startPreview]);

  useEffect(() => {
    const target = host.current;
    if (!hasPreview || !target) return;
    let active = true;
    let player: Player | undefined;
    const timer = window.setTimeout(fail, 16_000);

    function fail() {
      if (!active) return;
      window.clearTimeout(timer);
      setPlayback((current) =>
        current === "starting-preview" || current === "preview" ? "preview-unavailable" : current,
      );
    }

    void loadPlayerApi()
      .then((api) => {
        if (!active) return;

        const src = embedUrl(id, loop);
        src.searchParams.set("enablejsapi", "1");
        src.searchParams.set("origin", window.location.origin);

        const iframe = document.createElement("iframe");
        iframe.src = src.href;
        iframe.title = title;
        iframe.tabIndex = -1;
        iframe.setAttribute("aria-hidden", "true");
        iframe.setAttribute("sandbox", sandbox);
        iframe.allow = permissions;
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = referrerPolicy;
        iframe.className = frameClass;
        target.append(iframe);

        function revealPlayer() {
          if (!active) return;
          window.clearTimeout(timer);
          iframe.tabIndex = 0;
          iframe.removeAttribute("aria-hidden");
          setPlayback((current) => (current === "starting-preview" ? "preview" : current));
        }

        player = new api.Player(iframe, {
          events: {
            onReady: ({ target }) => {
              if (!active) return;
              target.mute();
              target.playVideo();
            },
            onStateChange: ({ data }) => {
              if (data === api.PlayerState.PLAYING) revealPlayer();
            },
            onAutoplayBlocked: fail,
            onError: fail,
          },
        });
      })
      .catch(fail);

    return () => {
      active = false;
      window.clearTimeout(timer);
      player?.destroy();
      target.replaceChildren();
    };
  }, [hasPreview, id, loop, title]);

  const manualSrc = playback === "manual" ? embedUrl(id, loop) : null;
  manualSrc?.searchParams.set("autoplay", "1");
  manualSrc?.searchParams.set("mute", "1");

  return (
    <div
      ref={frame}
      className={`relative aspect-video min-h-[200px] w-full min-w-0 overflow-hidden rounded-2xl bg-surface ${className}`}
      onPointerEnter={(event) => {
        if (previewOnHover && event.pointerType === "mouse" && !reduceMotion) startPreview();
      }}
    >
      <div ref={host} />
      {manualSrc && (
        <iframe
          ref={focusManualPlayer}
          src={manualSrc.href}
          title={title}
          data-video-player="manual"
          sandbox={sandbox}
          allow={permissions}
          allowFullScreen
          referrerPolicy={referrerPolicy}
          className={frameClass}
        />
      )}
      {playback !== "preview" && playback !== "manual" && (
        <button
          type="button"
          aria-label={`Play ${title}`}
          onClick={() => setPlayback("manual")}
          className="group absolute inset-0 grid w-full cursor-pointer place-items-center bg-surface focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {poster && (
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <span className="absolute inset-0 bg-ink/20" aria-hidden="true" />
          <span className="relative grid size-14 place-items-center rounded-full bg-deep text-white shadow-soft group-hover:bg-ink">
            <Play className="ml-1 size-6" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
