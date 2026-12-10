import { createClock, silentClock, type ClickClock } from "./audio";
import { TICKS_PER_BEAT } from "./durations";
import type { PlayMark, Voice } from "@/lib/playback/types";
import type { ClickLevel, ClickPhase, StreamClick } from "./notation";

// 1.5 s rides out a big redraw on a slow machine (4008 columns landing mid-run lay out in up to ~0.95 s). See DECISIONS "Click lookahead".
export const LOOKAHEAD_S = 1.5;
export const TOP_UP_MS = 25;
export const START_LEAD_S = 0.05;
export const AUDIO_START_TIMEOUT_MS = 1000;
export const PULSE_MS = 100;

export type StopReason = "tap" | "left" | "hidden" | "audio-lost" | "fell-behind" | "ended";
export type EngineState = "idle" | "starting" | "running";

export interface QueuedClick {
  readonly time: number;
  readonly tick: number;
  readonly level: ClickLevel;
  readonly phase: ClickPhase;
  readonly count: number | null;
}

export interface StreamNote {
  readonly kind: "note";
  readonly tick: number;
  readonly endTick: number;
  readonly voice: Voice;
}
export interface StreamMark {
  readonly kind: "mark";
  readonly tick: number;
  readonly mark: PlayMark;
}
export interface StreamEnd {
  readonly kind: "end";
  readonly tick: number;
}
/** `StreamClick` has no `kind`, so every click stream and test still fits. */
export type StreamItem = StreamClick | StreamNote | StreamMark | StreamEnd;

export type EngineChange =
  | { kind: "state"; state: EngineState }
  | { kind: "soundless" }
  | { kind: "stopped"; reason: StopReason };

export interface ClickEngine {
  readonly state: EngineState;
  /** Synchronous up to and including making the clock. Does nothing unless idle. */
  start(run: {
    bpm: number;
    stream: Iterator<StreamItem>;
    /** Decides at queue time whether a click is sent to the port; the display queue always gets it. Default: every click. */
    audible?: (click: StreamClick) => boolean;
    /** Passed to `makeClock`, so the port builds its notes bus only for a notes run. */
    voices?: boolean;
  }): void;
  stop(reason: StopReason): void;
  /** Takes effect at the next click not yet queued. */
  setTempo(bpm: number): void;
  /** Clicks whose time has arrived, oldest first, removed from the display queue. */
  due(): readonly QueuedClick[];
  /** The tick now, between the last click shown and the next one queued. Null before the first click. Reads only. */
  playhead(): number | null;
  /** Marks whose time has arrived, oldest first, removed from the mark queue. */
  dueMarks(): readonly { time: number; mark: PlayMark }[];
}

export interface EngineDeps {
  makeClock?: (opts?: { voices?: boolean }) => ClickClock;
  makeSilentClock?: () => ClickClock;
  setTimer?: (fn: () => void, ms: number) => unknown;
  clearTimer?: (handle: unknown) => void;
  onChange?: (change: EngineChange) => void;
}

export function createEngine(deps: EngineDeps = {}): ClickEngine {
  const makeClock = deps.makeClock ?? createClock;
  const makeSilent = deps.makeSilentClock ?? silentClock;
  const setTimer = deps.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
  const clearTimer = deps.clearTimer ?? ((h) => clearTimeout(h as ReturnType<typeof setTimeout>));
  const emit = (change: EngineChange) => deps.onChange?.(change);

  let state: EngineState = "idle";
  let clock: ClickClock | null = null;
  let stream: Iterator<StreamItem> | null = null;
  let audible: ((click: StreamClick) => boolean) | undefined;
  let bpm = 0;
  let anchor = { tick: 0, time: 0 };
  let pending: StreamItem | null = null;
  let last: { tick: number; time: number } | null = null;
  let queue: QueuedClick[] = [];
  let shown: QueuedClick | null = null;
  let marks: { time: number; mark: PlayMark }[] = [];
  let endAt = 0;
  let ended = false;
  let timer: unknown = null;
  let startTimer: unknown = null;
  let generation = 0;

  const timeOf = (tick: number) =>
    anchor.time + ((tick - anchor.tick) / TICKS_PER_BEAT) * (60 / bpm);

  const setState = (next: EngineState) => {
    state = next;
    emit({ kind: "state", state: next });
  };

  function clearTimers() {
    if (timer !== null) clearTimer(timer);
    if (startTimer !== null) clearTimer(startTimer);
    timer = null;
    startTimer = null;
  }

  function stop(reason: StopReason) {
    if (state === "idle") return;
    generation++;
    clearTimers();
    const closing = clock;
    clock = null;
    stream = null;
    pending = null;
    last = null;
    queue = [];
    shown = null;
    marks = [];
    endAt = 0;
    ended = false;
    audible = undefined;
    closing?.close();
    setState("idle");
    emit({ kind: "stopped", reason });
  }

  function topUp() {
    timer = null;
    if (state !== "running" || !clock || !stream) return;
    const now = clock.now();
    while (!ended) {
      if (!pending) {
        const step = stream.next();
        if (step.done) {
          // A dry queue is a failure to keep time, and says so.
          stop("fell-behind");
          return;
        }
        pending = step.value;
      }
      const item = pending;
      const time = timeOf(item.tick);
      if (time >= now + LOOKAHEAD_S) break;
      if (time < now) {
        stop("fell-behind");
        return;
      }
      if (!("kind" in item)) {
        if (audible?.(item) ?? true) clock.schedule(time, item.level);
        queue.push({ time, tick: item.tick, level: item.level, phase: item.phase, count: item.count });
      } else if (item.kind === "note") {
        clock.note?.(time, timeOf(item.endTick), item.voice);
      } else if (item.kind === "mark") {
        marks.push({ time, mark: item.mark });
      } else {
        endAt = time;
        ended = true;
      }
      last = { tick: item.tick, time };
      pending = null;
    }
    if (ended && now >= endAt) {
      stop("ended");
      return;
    }
    timer = setTimer(topUp, TOP_UP_MS);
  }

  function begin(token: number, ready: boolean, from: ClickClock) {
    if (token !== generation || state !== "starting") return;
    if (startTimer !== null) clearTimer(startTimer);
    startTimer = null;
    if (!ready) {
      from.close();
      clock = makeSilent();
      emit({ kind: "soundless" });
    }
    anchor = { tick: 0, time: clock!.now() + START_LEAD_S };
    setState("running");
    topUp();
  }

  return {
    get state() {
      return state;
    },
    start(run) {
      if (state !== "idle") return;
      const made = makeClock({ voices: run.voices === true });
      clock = made;
      stream = run.stream;
      audible = run.audible;
      bpm = run.bpm;
      pending = null;
      last = null;
      queue = [];
      marks = [];
      endAt = 0;
      ended = false;
      const token = ++generation;
      setState("starting");
      made.onLost(() => {
        if (token === generation) stop("audio-lost");
      });
      if (!made.audible) emit({ kind: "soundless" });
      let settled = false;
      const settle = (ready: boolean) => {
        if (settled) return;
        settled = true;
        begin(token, ready, made);
      };
      startTimer = setTimer(() => settle(false), AUDIO_START_TIMEOUT_MS);
      made.ready().then(settle, () => settle(false));
    },
    stop,
    setTempo(next) {
      if (next === bpm) return;
      if (state === "running" && last && pending && clock) {
        const nextTime = last.time + ((pending.tick - last.tick) / TICKS_PER_BEAT) * (60 / next);
        anchor = { tick: pending.tick, time: Math.max(nextTime, clock.now() + START_LEAD_S) };
      }
      bpm = next;
    },
    due() {
      if (!clock || queue.length === 0) return [];
      const now = clock.now();
      let n = 0;
      while (n < queue.length && queue[n].time <= now) n++;
      if (n === 0) return [];
      const taken = queue.splice(0, n);
      shown = taken[taken.length - 1];
      return taken;
    },
    dueMarks() {
      if (!clock || marks.length === 0) return [];
      const now = clock.now();
      let n = 0;
      while (n < marks.length && marks[n].time <= now) n++;
      return n === 0 ? [] : marks.splice(0, n);
    },
    playhead() {
      if (!clock || !shown) return null;
      const next = queue[0];
      if (!next) return shown.tick;
      const span = next.time - shown.time;
      if (span <= 0) return shown.tick;
      const fraction = Math.min(1, Math.max(0, (clock.now() - shown.time) / span));
      return shown.tick + fraction * (next.tick - shown.tick);
    },
  };
}
