import { heroNames } from "@/content/home";

export const HERO_AUTOPLAY_MS = 3000;
export const DEFAULT_HERO_SLIDE = 2;

// IDs keep their original hero numbers; Hero 3 is now a standalone section. Hero 4 is hidden.
export const HERO_SLIDES = [
  { id: 1, name: heroNames[0] },
  { id: 2, name: heroNames[1] },
  { id: 5, name: heroNames[4] },
] as const;

export type HeroSlideId = (typeof HERO_SLIDES)[number]["id"];

export function isHeroSlideId(value: number): value is HeroSlideId {
  return HERO_SLIDES.some((slide) => slide.id === value);
}

export type HeroSliderState = {
  active: HeroSlideId;
  paused: boolean;
  sequenceComplete: boolean;
};

export type HeroSliderAction =
  | { type: "pause" }
  | { type: "advance" }
  | { type: "select"; id: HeroSlideId }
  | { type: "sequence-complete" };

export const initialHeroSliderState: HeroSliderState = {
  active: DEFAULT_HERO_SLIDE,
  paused: false,
  sequenceComplete: true,
};

function slideState(id: HeroSlideId): HeroSliderState {
  return { active: id, paused: false, sequenceComplete: id !== 5 };
}

export function heroSliderReducer(state: HeroSliderState, action: HeroSliderAction): HeroSliderState {
  if (action.type === "pause") return state.paused ? state : { ...state, paused: true };
  if (action.type === "sequence-complete") {
    return state.active === 5 ? { ...state, sequenceComplete: true } : state;
  }
  if (action.type === "select") return action.id === state.active ? state : slideState(action.id);

  if (state.paused || (state.active === 5 && !state.sequenceComplete)) return state;
  const index = HERO_SLIDES.findIndex((slide) => slide.id === state.active);
  const next = HERO_SLIDES[(index + 1) % HERO_SLIDES.length]!;
  return slideState(next.id);
}
