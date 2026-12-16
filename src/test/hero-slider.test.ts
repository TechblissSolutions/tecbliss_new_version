import { describe, expect, it } from "vitest";
import {
  DEFAULT_HERO_SLIDE,
  HERO_AUTOPLAY_MS,
  HERO_SLIDES,
  heroSliderReducer,
  initialHeroSliderState,
  type HeroSliderState,
} from "@/components/home/hero-slider";

describe("hero slider", () => {
  it("opens on Hero 2 and advances every 3 seconds", () => {
    expect(DEFAULT_HERO_SLIDE).toBe(2);
    expect(initialHeroSliderState.active).toBe(2);
    expect(HERO_AUTOPLAY_MS).toBe(3000);
  });

  it("has three dots and excludes the standalone Hero 3 and hidden Hero 4", () => {
    expect(HERO_SLIDES.map((slide) => slide.id)).toEqual([1, 2, 5]);
    expect(heroSliderReducer(initialHeroSliderState, { type: "advance" }).active).toBe(5);
  });

  it("stays paused on interaction and does not resume when its dot is reselected", () => {
    const paused = heroSliderReducer(initialHeroSliderState, { type: "pause" });
    expect(heroSliderReducer(paused, { type: "advance" })).toBe(paused);
    expect(heroSliderReducer(paused, { type: "select", id: 2 })).toBe(paused);
  });

  it("resumes only when a different slide is selected with a dot", () => {
    const paused: HeroSliderState = { active: 2, paused: true, sequenceComplete: true };
    const selected = heroSliderReducer(paused, { type: "select", id: 1 });
    expect(selected).toEqual({ active: 1, paused: false, sequenceComplete: true });
    expect(heroSliderReducer(selected, { type: "advance" }).active).toBe(2);
  });

  it("holds Hero 5 until its full card sequence completes, then loops the slider", () => {
    const playing: HeroSliderState = { active: 5, paused: false, sequenceComplete: false };
    expect(heroSliderReducer(playing, { type: "advance" })).toBe(playing);
    const complete = heroSliderReducer(playing, { type: "sequence-complete" });
    expect(complete.sequenceComplete).toBe(true);
    expect(heroSliderReducer(complete, { type: "advance" }).active).toBe(1);
  });
});
