import { motion } from "framer-motion";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { SHOW_HERO_SWITCHER } from "@/content/home";
import { HeroV1 } from "./Hero";
import { DEFAULT_QUOTE_FORM_STATE, HeroV2, HeroV4, HeroV5, type QuoteFormState } from "./HeroVariants";
import {
  DEFAULT_HERO_SLIDE,
  HERO_AUTOPLAY_MS,
  HERO_SLIDES,
  heroSliderReducer,
  initialHeroSliderState,
  isHeroSlideId,
  type HeroSlideId,
} from "./hero-slider";

const STORE = "tb-hero-variant";

function readInitial(): HeroSlideId {
  const query = Number(new URLSearchParams(window.location.search).get("hero"));
  if (isHeroSlideId(query)) return query;
  try {
    const stored = Number(window.localStorage.getItem(STORE));
    if (isHeroSlideId(stored)) return stored;
  } catch { /* storage blocked */ }
  return DEFAULT_HERO_SLIDE;
}

export function Hero() {
  const [state, dispatch] = useReducer(heroSliderReducer, initialHeroSliderState);
  const [ready, setReady] = useState(false);
  const [quoteForm, setQuoteForm] = useState<QuoteFormState>(() => ({
    ...DEFAULT_QUOTE_FORM_STATE,
    addons: [...DEFAULT_QUOTE_FORM_STATE.addons],
  }));
  const dots = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    dispatch({ type: "select", id: readInitial() });
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    url.searchParams.set("hero", String(state.active));
    window.history.replaceState(window.history.state, "", url);
    try { window.localStorage.setItem(STORE, String(state.active)); } catch { /* ignore */ }
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("event", "hero_variant_view", { variant: state.active });
  }, [ready, state.active]);

  useEffect(() => {
    if (!ready || state.paused || (state.active === 5 && !state.sequenceComplete)) return;
    const timer = window.setTimeout(() => dispatch({ type: "advance" }), HERO_AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [ready, state.active, state.paused, state.sequenceComplete]);

  const pause = useCallback(() => dispatch({ type: "pause" }), []);
  const completeSequence = useCallback(() => dispatch({ type: "sequence-complete" }), []);
  const choose = useCallback((id: HeroSlideId) => dispatch({ type: "select", id }), []);

  return (
    // Active slide: relative (in flow, sets container height).
    // Inactive slides: absolute inset-0 (overlay only, no layout height contribution).
    // This prevents blank white space below shorter active slides.
    <div className="relative min-h-[100svh]" aria-label="Homepage highlights">
      {HERO_SLIDES.map(({ id }) => {
        const isActive = id === state.active;
        return (
          <motion.div
            key={id}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden={isActive ? undefined : true}
            className={isActive ? "relative z-10" : "absolute inset-0 z-0 pointer-events-none"}
            ref={(el) => {
              if (!el) return;
              isActive ? el.removeAttribute("inert") : el.setAttribute("inert", "");
            }}
            onFocusCapture={isActive ? pause : undefined}
            onPointerDownCapture={isActive ? pause : undefined}
            onClickCapture={isActive ? pause : undefined}
            onInputCapture={isActive ? pause : undefined}
          >
            {id === 1 && <HeroV1 />}
            {id === 2 && <HeroV2 form={quoteForm} onFormChange={setQuoteForm} />}
            {id === 4 && <HeroV4 />}
            {id === 5 && <HeroV5 onSequenceComplete={completeSequence} />}
          </motion.div>
        );
      })}

      {SHOW_HERO_SWITCHER && (
        <div className="pointer-events-none absolute inset-x-0 top-[calc(100svh-150px)] z-40 hidden justify-center lg:flex">
          <div
            role="radiogroup"
            aria-label="Choose hero design"
            className="glass pointer-events-auto flex items-center gap-2 rounded-full px-3 py-2.5 shadow-soft"
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const current = HERO_SLIDES.findIndex((slide) => slide.id === state.active);
              const direction = event.key === "ArrowRight" ? 1 : -1;
              const nextIndex = (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length;
              const next = HERO_SLIDES[nextIndex]!;
              choose(next.id);
              dots.current[nextIndex]?.focus();
            }}
          >
            {HERO_SLIDES.map((slide, index) => {
              const active = slide.id === state.active;
              return (
                <button
                  key={slide.id}
                  ref={(element) => { dots.current[index] = element; }}
                  role="radio"
                  aria-checked={active}
                  aria-label={slide.name}
                  title={slide.name}
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(slide.id)}
                  className="group relative grid h-7 w-7 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span className={`block h-2.5 rounded-full transition-all duration-300 ${active ? "w-6 bg-primary" : "w-2.5 bg-muted-foreground/30 group-hover:bg-primary/60"}`} />
                  <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-deep px-2 py-1 text-[11px] font-medium text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{slide.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
