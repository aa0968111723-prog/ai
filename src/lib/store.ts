import { create } from "zustand";
import type { ForkId, Layer } from "./trace-types";
import { DEMO_RUN, TOTAL_DURATION } from "./demo-run";

type Speed = 0.5 | 1 | 2;

function forkChosen() {
  return typeof window !== "undefined" && sessionStorage.getItem("lucid-fork-chosen") === "1";
}

type AppState = {
  layer: Layer;
  setLayer: (layer: Layer) => void;
  t: number;
  playing: boolean;
  speed: Speed;
  selectedId: string | null;
  fork: ForkId;
  play: () => void;
  pause: () => void;
  setSpeed: (speed: Speed) => void;
  seek: (t: number) => void;
  select: (id: string | null) => void;
  chooseFork: (fork: ForkId) => void;
  reset: () => void;
  tick: (dt: number) => void;
  teachingStep: number;
  setTeachingStep: (n: number) => void;
};

export const useApp = create<AppState>((set, get) => ({
  layer: "beginner",
  setLayer: (layer) => {
    set({ layer });
    if (typeof window !== "undefined") localStorage.setItem("lucid-layer", layer);
  },
  t: 0,
  playing: false,
  speed: 1,
  selectedId: null,
  fork: "negotiate",
  teachingStep: 0,
  setTeachingStep: (n) => set({ teachingStep: n }),
  play: () => {
    const { t } = get();
    const gate = DEMO_RUN.events.find((e) => e.kind === "human");
    if (gate && t >= gate.t && t < gate.t + 0.2 && !forkChosen() && get().fork !== "auto") {
      set({ playing: false, t: gate.t, selectedId: gate.id });
      return;
    }
    set({ playing: true });
  },
  pause: () => set({ playing: false }),
  setSpeed: (speed) => set({ speed }),
  seek: (t) => {
    const clamped = Math.max(0, Math.min(TOTAL_DURATION, t));
    const event = visibleEvents(clamped, get().fork).find(
      (e) => clamped >= e.t && clamped <= e.t + e.duration,
    );
    set({ t: clamped, selectedId: event?.id ?? get().selectedId, playing: false });
  },
  select: (id) => {
    if (!id) {
      set({ selectedId: null });
      return;
    }
    const ev = DEMO_RUN.events.find((e) => e.id === id);
    if (ev) set({ selectedId: id, t: ev.t + 0.15, playing: false });
    else set({ selectedId: id });
  },
  chooseFork: (fork) => {
    if (typeof window !== "undefined") sessionStorage.setItem("lucid-fork-chosen", "1");
    const gate = DEMO_RUN.events.find((e) => e.kind === "human");
    if (fork === "auto") {
      set({ fork, playing: true, t: 21.6 });
      return;
    }
    set({ fork, playing: true, t: gate ? gate.t + gate.duration : get().t });
  },
  reset: () => {
    if (typeof window !== "undefined") sessionStorage.removeItem("lucid-fork-chosen");
    set({ t: 0, playing: false, selectedId: null, teachingStep: 0 });
  },
  tick: (dt) => {
    const { t, playing, speed, fork } = get();
    if (!playing) return;
    const gate = DEMO_RUN.events.find((e) => e.kind === "human");
    const next = t + dt * speed;
    if (gate && t < gate.t && next >= gate.t && !forkChosen() && fork !== "auto") {
      set({ t: gate.t, playing: false, selectedId: gate.id });
      return;
    }
    if (next >= TOTAL_DURATION) {
      set({ t: TOTAL_DURATION, playing: false });
      return;
    }
    const active = visibleEvents(next, fork).find(
      (e) => next >= e.t && next <= e.t + Math.max(e.duration, 0.4),
    );
    set({ t: next, selectedId: active?.id ?? get().selectedId });
  },
}));

export function hydrateLayer() {
  if (typeof window === "undefined") return;
  const saved = localStorage.getItem("lucid-layer");
  if (saved === "beginner" || saved === "semi" || saved === "pro") {
    useApp.setState({ layer: saved });
  }
}

export function visibleEvents(t: number, fork: ForkId) {
  return DEMO_RUN.events.filter((e) => {
    if (e.fork && e.fork !== fork) return false;
    if (e.excludeForks?.includes(fork)) return false;
    return e.t <= t + 0.05;
  });
}

export function eventsForFork(fork: ForkId) {
  return DEMO_RUN.events.filter((e) => {
    if (e.fork && e.fork !== fork) return false;
    if (e.excludeForks?.includes(fork)) return false;
    return true;
  });
}

export function isHumanGateOpenAt(t: number) {
  if (useApp.getState().fork === "auto") return false;
  const gate = DEMO_RUN.events.find((e) => e.kind === "human");
  if (!gate) return false;
  return t >= gate.t && t < gate.t + gate.duration + 0.05 && !forkChosen();
}

export { TOTAL_DURATION };
