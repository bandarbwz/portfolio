"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControlsWithThen,
  type MotionValue,
  type ValueAnimationTransition,
} from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { playPageTurnSound, preloadPageTurnSounds } from "@/lib/sounds";

export interface BookSpreadItem {
  id: string;
  category: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  credentialId?: string | null;
  credentialUrl?: string | null;
  /** 1 or 2 images displayed on the Left Page (stacked vertically if 2). */
  leftImages?: string[];
  /** Optional 1 or 2 photos displayed under the text on the Right Page. */
  rightImages?: string[];
}

export interface BookPageCurlProps {
  items: BookSpreadItem[];
  coverTitle: string;
  isRtl?: boolean;
  labels?: {
    dragOpen: string;
    dragFlip: string;
    prev: string;
    next: string;
    close: string;
    open: string;
    viewCredential: string;
    noImageTitle: string;
  };
}

const W = 440;
const H = 560;
const HIDDEN = "polygon(0px 0px, 0px 0px, 0px 0px)";
const OPEN_THRESHOLD = 0.35;

const turnEase = { duration: 0.72, ease: [0.22, 1, 0.36, 1] } as const;
const shiftSpring = { type: "spring", stiffness: 110, damping: 22 } as const;
const tween = { duration: 0.2, ease: "easeOut" } as const;

type Point = [number, number];

function constrain(rawX: number, rawY: number): Point {
  let x = rawX;
  let y = Math.min(rawY, H);
  let d = Math.hypot(x, y - H);
  if (d > W) {
    x = (x / d) * W;
    y = H + ((y - H) / d) * W;
  }
  const diagonal = Math.hypot(W, H);
  d = Math.hypot(x, y);
  if (d > diagonal) {
    x = (x / d) * diagonal;
    y = (y / d) * diagonal;
  }
  return [x, y];
}

function clipHalf(
  polygon: Point[],
  nx: number,
  ny: number,
  k: number,
  keepCorner: boolean
) {
  const side = ([x, y]: Point) => x * nx + y * ny - k;
  const inside = (value: number) => (keepCorner ? value > 0 : value <= 0);
  const out: Point[] = [];
  polygon.forEach((a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    const sa = side(a);
    const sb = side(b);
    if (inside(sa)) out.push(a);
    if (inside(sa) !== inside(sb)) {
      const t = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out;
}

function toPolygon(points: Point[]) {
  if (points.length < 3) return HIDDEN;
  return `polygon(${points
    .map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`)
    .join(", ")})`;
}

interface Fold {
  coverClip: string;
  flapClip: string;
  flapTransform: string;
  underShade: string;
  flapShade: string;
}

const CLOSED: Fold = {
  coverClip: "none",
  flapClip: HIDDEN,
  flapTransform: "none",
  underShade: "none",
  flapShade: "none",
};

function computeFold(rawX: number, rawY: number): Fold {
  const [x, y] = constrain(rawX, rawY);
  const vx = W - x;
  const vy = H - y;
  const distance = Math.hypot(vx, vy);
  if (distance < 0.5) return CLOSED;

  const nx = vx / distance;
  const ny = vy / distance;
  const k = ((W + x) / 2) * nx + ((H + y) / 2) * ny;

  const page: Point[] = [
    [0, 0],
    [W, 0],
    [W, H],
    [0, H],
  ];
  const cover = clipHalf(page, nx, ny, k, false);
  const corner = clipHalf(page, nx, ny, k, true);
  const flap = corner.map(([px, py]): Point => {
    const s = px * nx + py * ny - k;
    return [px - 2 * s * nx, py - 2 * s * ny];
  });

  const a = 2 * nx * nx - 1;
  const b = 2 * nx * ny;
  const c = -2 * nx * ny;
  const d = 1 - 2 * ny * ny;
  const e = W * (1 - 2 * nx * nx) + 2 * k * nx;
  const f = -2 * nx * ny * W + 2 * k * ny;

  const angle = (Math.atan2(nx, -ny) * 180) / Math.PI;
  const depth = Math.min(1, distance / 100);
  const underLength = W * Math.abs(nx) + H * Math.abs(ny);
  const underStop = k - ((W / 2) * nx + (H / 2) * ny) + underLength / 2;
  const flapLength = 2 * W * Math.abs(nx) + H * Math.abs(ny);
  const flapStop = -(k - (H / 2) * ny) + flapLength / 2;

  return {
    coverClip: toPolygon(cover),
    flapClip: toPolygon(flap),
    flapTransform: `matrix(${a}, ${b}, ${c}, ${d}, ${e}, ${f})`,
    underShade: `linear-gradient(${angle}deg, rgba(0,0,0,0) ${Math.max(
      0,
      underStop - 20
    )}px, rgba(0,0,0,${0.14 * depth}) ${underStop + 4}px, rgba(0,0,0,0) ${
      underStop + 52
    }px)`,
    flapShade: `linear-gradient(${angle + 180}deg, rgba(0,0,0,0) ${Math.max(
      0,
      flapStop - 24
    )}px, rgba(0,0,0,${0.12 * depth}) ${flapStop + 6}px, rgba(0,0,0,0) ${
      flapStop + 68
    }px)`,
  };
}

function useFoldStyle(fold: MotionValue<Fold>, key: keyof Fold) {
  return useTransform(fold, (value) => value[key]);
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  origin: Point;
  scale: number;
  mode: "cover" | "next" | "prev";
  started: boolean;
}

function LeftImagePage({
  item,
  noImageTitle,
}: {
  item: BookSpreadItem;
  noImageTitle: string;
}) {
  const images = item.leftImages?.filter(Boolean) ?? [];

  return (
    <div
      style={{
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      className="relative flex h-full w-full flex-col overflow-hidden rounded-l-2xl bg-surface p-5 ring-1 ring-border"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-linear-to-l from-black/10 to-transparent" />

      {images.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
          <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-muted">
            {noImageTitle}
          </span>
          <p className="font-display text-base font-semibold text-foreground">
            {item.title}
          </p>
          <p className="text-xs text-muted">{item.date}</p>
        </div>
      ) : images.length === 1 ? (
        <div className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden">
          <img
            src={images[0]}
            alt={item.title}
            decoding="async"
            loading="eager"
            className="max-h-full max-w-full rounded-2xl object-contain"
            draggable={false}
          />
        </div>
      ) : (
        <div className="grid flex-1 min-h-0 grid-rows-2 gap-3">
          {images.slice(0, 2).map((src, idx) => (
            <div
              key={src}
              className="relative flex min-h-0 items-center justify-center overflow-hidden"
            >
              <img
                src={src}
                alt={`${item.title} ${idx + 1}`}
                decoding="async"
                loading="eager"
                className="max-h-full max-w-full rounded-2xl object-contain"
                draggable={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RightTextPage({
  item,
  isRtl,
  viewCredentialLabel,
}: {
  item: BookSpreadItem;
  isRtl: boolean;
  viewCredentialLabel: string;
}) {
  const photos = item.rightImages?.filter(Boolean) ?? [];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
      }}
      className="relative flex h-full w-full flex-col overflow-hidden rounded-r-2xl bg-surface p-6 ring-1 ring-border"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-linear-to-r from-black/10 to-transparent" />

      <div className="flex items-center justify-end text-[11px] font-medium text-muted">
        <span className="tabular-nums">{item.date}</span>
      </div>

      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-foreground">
        {item.title}
      </h3>

      <p className="mt-1 text-xs font-medium text-muted">{item.issuer}</p>

      <div className="mt-3 h-px w-10 bg-foreground/30" />

      {item.description && (
        <p className="mt-3 text-xs leading-relaxed text-foreground/85 sm:text-[13px]">
          {item.description}
        </p>
      )}

      {item.credentialId && (
        <p className="mt-2 text-[11px] text-muted">
          ID:{" "}
          <span className="font-mono text-foreground">{item.credentialId}</span>
        </p>
      )}

      {photos.length > 0 && (
        <div
          className={`mt-3 grid min-h-0 flex-1 gap-2.5 ${
            photos.length > 1 ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
          {photos.slice(0, 2).map((src, idx) => (
            <div
              key={src}
              className="relative flex min-h-0 items-center justify-center overflow-hidden"
            >
              <img
                src={src}
                alt={`${item.title} photo ${idx + 1}`}
                decoding="async"
                loading="eager"
                className="max-h-full max-w-full rounded-2xl object-contain"
                draggable={false}
              />
            </div>
          ))}
        </div>
      )}

      {item.credentialUrl && (
        <div className="mt-auto flex items-center pt-3">
          <a
            href={item.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerDown={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
          >
            <span>{viewCredentialLabel}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

export function BookPageCurl({
  items,
  coverTitle,
  isRtl = false,
  labels = {
    dragOpen: "Drag the corner or click Open",
    dragFlip: "Drag the corner to turn page, or use arrows",
    prev: "Previous",
    next: "Next",
    close: "Close",
    open: "Open Book",
    viewCredential: "View Credential",
    noImageTitle: "In Progress",
  },
}: BookPageCurlProps) {
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<DragState | null>(null);
  const interacted = useRef(false);
  const turnTokenRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const preloadedImgsRef = useRef<HTMLImageElement[]>([]);
  const animRefs = useRef<{
    px?: AnimationPlaybackControlsWithThen;
    py?: AnimationPlaybackControlsWithThen;
    shift?: AnimationPlaybackControlsWithThen;
  }>({});

  const [bookScale, setBookScale] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [fromIndex, setFromIndex] = useState(0);
  const [turningDir, setTurningDir] = useState<
    "idle" | "cover" | "next" | "prev"
  >("idle");

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const updateScale = () => {
      const available = el.clientWidth - 16;
      setBookScale(Math.min(1, Math.max(0.32, available / (W * 2))));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const px = useMotionValue(W);
  const py = useMotionValue(H);
  const shift = useMotionValue(-W / 2);

  const fold = useTransform([px, py], ([x, y]: number[]) => computeFold(x, y));
  const coverClip = useFoldStyle(fold, "coverClip");
  const flapClip = useFoldStyle(fold, "flapClip");
  const flapTransform = useFoldStyle(fold, "flapTransform");
  const underShade = useFoldStyle(fold, "underShade");
  const flapShade = useFoldStyle(fold, "flapShade");

  const total = items.length;
  const currentItem = items[pageIndex] ?? items[0];
  const fromItem = items[fromIndex] ?? currentItem;

  // Preload and decode all spread images & audio when book nears viewport so flaps never flash blank
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    let started = false;
    const warmCache = () => {
      if (started) return;
      started = true;
      preloadPageTurnSounds();
      const urls: string[] = [];
      for (const spread of items) {
        for (const src of [
          ...(spread.leftImages ?? []),
          ...(spread.rightImages ?? []),
        ]) {
          if (src && !urls.includes(src)) urls.push(src);
        }
      }
      preloadedImgsRef.current = urls.map((src) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
        img.decode?.().catch(() => {});
        return img;
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          warmCache();
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  const stopAllAnims = () => {
    animRefs.current.px?.stop();
    animRefs.current.py?.stop();
  };

  useEffect(() => {
    animRefs.current.shift?.stop();
    animRefs.current.shift = animate(
      shift,
      isOpen ? 0 : -W / 2,
      reduce ? tween : shiftSpring
    );
  }, [isOpen, reduce, shift]);

  const moveCorner = (
    target: Point,
    transition: ValueAnimationTransition<number>,
    liftY?: number,
    onDone?: () => void,
    startFrom?: Point
  ) => {
    stopAllAnims();
    isAnimatingRef.current = true;
    const token = ++turnTokenRef.current;
    const [x, y] = startFrom ?? constrain(px.get(), py.get());
    px.set(x);
    py.set(y);
    // Use explicit [start, target] keyframes so motion never short-circuits when start === prevTarget
    const a1 = animate(px, [x, target[0]], transition);
    const a2 = animate(
      py,
      liftY === undefined ? [y, target[1]] : [y, liftY, target[1]],
      transition
    );
    animRefs.current.px = a1;
    animRefs.current.py = a2;
    a1.then(() => {
      if (turnTokenRef.current === token) {
        isAnimatingRef.current = false;
        onDone?.();
      }
    });
  };

  const openBook = () => {
    if (isOpen || isAnimatingRef.current) return;
    playPageTurnSound();
    setTurningDir("cover");
    setIsOpen(true);
    moveCorner(
      [-W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.74,
      () => {
        setTurningDir("idle");
        px.set(-W);
        py.set(H);
      },
      [W, H]
    );
  };

  const closeBook = () => {
    if (!isOpen || isAnimatingRef.current) return;
    playPageTurnSound();
    setTurningDir("cover");
    animRefs.current.shift?.stop();
    animRefs.current.shift = animate(
      shift,
      -W / 2,
      reduce ? tween : turnEase
    );
    moveCorner(
      [W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.74,
      () => {
        setIsOpen(false);
        setPageIndex(0);
        setTurningDir("idle");
        px.set(W);
        py.set(H);
      },
      [-W, H]
    );
  };

  const turnNext = () => {
    if (!isOpen) {
      openBook();
      return;
    }
    if (isAnimatingRef.current || pageIndex >= total - 1) return;
    const prevIdx = pageIndex;
    const nextIdx = Math.min(total - 1, prevIdx + 1);
    playPageTurnSound();
    setFromIndex(prevIdx);
    setPageIndex(nextIdx);
    setTurningDir("next");
    moveCorner(
      [-W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.76,
      () => {
        setTurningDir("idle");
        px.set(-W);
        py.set(H);
      },
      [W, H]
    );
  };

  const turnPrev = () => {
    if (!isOpen || isAnimatingRef.current) return;
    if (pageIndex === 0) {
      closeBook();
      return;
    }
    const prevIdx = pageIndex;
    const targetIdx = Math.max(0, prevIdx - 1);
    playPageTurnSound();
    setFromIndex(prevIdx);
    setPageIndex(targetIdx);
    setTurningDir("prev");
    moveCorner(
      [W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.76,
      () => {
        setTurningDir("idle");
        px.set(-W);
        py.set(H);
      },
      [-W, H]
    );
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || isAnimatingRef.current) return;
    interacted.current = true;
    stage.setPointerCapture(event.pointerId);

    const rect = stage.getBoundingClientRect();
    const scale = rect.width / (W * 2);
    const localX = (event.clientX - rect.left) / scale;

    if (!isOpen) {
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [W, H],
        scale,
        mode: "cover",
        started: false,
      };
      return;
    }

    if (localX < W) {
      const mode = pageIndex === 0 ? "cover" : "prev";
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [-W, H],
        scale,
        mode,
        started: false,
      };
    } else if (pageIndex < total - 1) {
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [W, H],
        scale,
        mode: "next",
        started: false,
      };
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.started) {
      if (Math.hypot(dx, dy) < 8) return;
      state.started = true;
      stopAllAnims();
      turnTokenRef.current++;
      setFromIndex(pageIndex);
      px.set(state.origin[0]);
      py.set(state.origin[1]);
      setTurningDir(state.mode);
    }
    px.set(state.origin[0] + dx / state.scale);
    py.set(state.origin[1] + dy / state.scale);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    drag.current = null;

    if (!state.started) {
      if (!isOpen) openBook();
      else if (state.mode === "next") turnNext();
      else turnPrev();
      return;
    }

    const [x] = constrain(px.get(), py.get());

    if (state.mode === "cover") {
      const shouldOpen = !isOpen
        ? x < W * OPEN_THRESHOLD
        : x < -W * OPEN_THRESHOLD;
      if (shouldOpen) {
        setIsOpen(true);
        moveCorner([-W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("idle");
          px.set(-W);
          py.set(H);
        });
      } else {
        animRefs.current.shift?.stop();
        animRefs.current.shift = animate(
          shift,
          -W / 2,
          reduce ? tween : shiftSpring
        );
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setIsOpen(false);
          setPageIndex(0);
          setTurningDir("idle");
          px.set(W);
          py.set(H);
        });
      }
    } else if (state.mode === "next") {
      if (x < W * OPEN_THRESHOLD) {
        const nextIdx = Math.min(total - 1, pageIndex + 1);
        setFromIndex(pageIndex);
        setPageIndex(nextIdx);
        playPageTurnSound();
        moveCorner([-W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("idle");
          px.set(-W);
          py.set(H);
        });
      } else {
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("idle");
          px.set(-W);
          py.set(H);
        });
      }
    } else if (state.mode === "prev") {
      if (x > -W * OPEN_THRESHOLD) {
        const prevIdx = Math.max(0, pageIndex - 1);
        setFromIndex(pageIndex);
        setPageIndex(prevIdx);
        playPageTurnSound();
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("idle");
          px.set(-W);
          py.set(H);
        });
      } else {
        moveCorner([-W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("idle");
          px.set(-W);
          py.set(H);
        });
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      if (!isOpen) openBook();
      else closeBook();
    } else if (event.key === "ArrowRight") {
      if (!isOpen) openBook();
      else turnNext();
    } else if (event.key === "ArrowLeft") {
      if (isOpen) turnPrev();
    } else {
      return;
    }
    interacted.current = true;
    event.preventDefault();
  };

  if (total === 0) return null;

  const leftBaseItem = turningDir === "next" ? fromItem : currentItem;
  const rightBaseItem = turningDir === "prev" ? fromItem : currentItem;

  const sheetFrontItem =
    turningDir === "next"
      ? fromItem
      : turningDir === "prev"
      ? currentItem
      : null;

  const sheetBackItem =
    turningDir === "next"
      ? currentItem
      : turningDir === "prev"
      ? fromItem
      : currentItem;

  return (
    <div
      ref={outerRef}
      dir="ltr"
      className="flex w-full flex-col items-center justify-center gap-4 overflow-x-clip py-2"
    >
      {/* Real 2-page 3D BookPageCurl sized dynamically to fit every viewport cleanly */}
      <div
        className="relative overflow-visible"
        style={{
          width: Math.round(W * 2 * bookScale),
          height: Math.round(H * bookScale) + 12,
        }}
      >
        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          aria-pressed={isOpen}
          aria-label={`${coverTitle}. ${isOpen ? labels.dragFlip : labels.dragOpen}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={{
            width: W * 2,
            height: H,
            transform: `scale(${bookScale})`,
            transformOrigin: "top left",
          }}
          className="relative shrink-0 cursor-grab touch-none rounded-2xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background active:cursor-grabbing"
        >
          <motion.div style={{ x: shift }} className="absolute inset-0">
            {/* Left base page — only mounted when open & not mid-cover-curl so cover unfolds seamlessly */}
            {isOpen && turningDir !== "cover" && (
              <div
                style={{ width: W, height: H }}
                className="absolute top-0 left-0"
              >
                <div className="absolute inset-0 -translate-x-1 translate-y-1 rounded-l-2xl bg-border/60 ring-1 ring-border" />
                <LeftImagePage
                  item={leftBaseItem}
                  noImageTitle={labels.noImageTitle}
                />
              </div>
            )}

            {/* Right page stack */}
            <div
              style={{ left: W, width: W, height: H }}
              className="absolute top-0"
            >
              <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-r-2xl bg-border/60 ring-1 ring-border" />

              {(isOpen || turningDir === "cover") && (
                <RightTextPage
                  item={rightBaseItem}
                  isRtl={isRtl}
                  viewCredentialLabel={labels.viewCredential}
                />
              )}

              {turningDir !== "idle" && (
                <motion.div
                  aria-hidden
                  style={{ backgroundImage: underShade }}
                  className="pointer-events-none absolute inset-0 rounded-r-2xl"
                />
              )}

              {/* Closed static cover OR curling cover */}
              {!isOpen && turningDir === "idle" ? (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-l-sm rounded-r-2xl bg-surface text-foreground ring-1 ring-border ring-inset">
                  <div className="absolute inset-0 bg-linear-to-br from-foreground/5 via-transparent to-black/20" />
                  <div className="absolute inset-y-0 left-0 w-4 bg-linear-to-r from-black/25 via-white/10 to-transparent" />

                  <p className="relative px-6 text-center font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl whitespace-nowrap">
                    {coverTitle}
                  </p>
                </div>
              ) : turningDir === "cover" ? (
                <motion.div
                  style={{ clipPath: coverClip }}
                  className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-l-sm rounded-r-2xl bg-surface text-foreground ring-1 ring-border ring-inset"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-foreground/5 via-transparent to-black/20" />
                  <div className="absolute inset-y-0 left-0 w-4 bg-linear-to-r from-black/25 via-white/10 to-transparent" />

                  <p className="relative px-6 text-center font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl whitespace-nowrap">
                    {coverTitle}
                  </p>
                </motion.div>
              ) : (
                turningDir !== "idle" &&
                sheetFrontItem && (
                  <motion.div
                    style={{
                      clipPath: coverClip,
                      transform: "translateZ(0)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-r-2xl will-change-[clip-path]"
                  >
                    <RightTextPage
                      item={sheetFrontItem}
                      isRtl={isRtl}
                      viewCredentialLabel={labels.viewCredential}
                    />
                  </motion.div>
                )
              )}

              {/* Folded flap */}
              {turningDir !== "idle" && (
                <motion.div
                  style={{
                    clipPath: flapClip,
                    transform: "translateZ(0)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="pointer-events-none absolute inset-0 will-change-[clip-path]"
                >
                  <motion.div
                    style={{
                      transform: flapTransform,
                      transformOrigin: "0 0",
                      width: W,
                      height: H,
                    }}
                    className="absolute inset-0 overflow-hidden rounded-l-2xl"
                  >
                    <LeftImagePage
                      item={sheetBackItem}
                      noImageTitle={labels.noImageTitle}
                    />
                  </motion.div>
                  <motion.div
                    aria-hidden
                    style={{
                      backgroundImage: flapShade,
                      left: 0,
                      width: W,
                    }}
                    className="pointer-events-none absolute inset-y-0 rounded-l-2xl"
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Controls & pagination */}
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex flex-wrap items-center justify-center gap-3 pt-1"
      >
        {!isOpen ? (
          <button
            type="button"
            onClick={openBook}
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-foreground/10 px-6 py-2.5 text-xs font-semibold text-foreground backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-foreground/40 hover:bg-foreground/15 active:scale-95"
          >
            <span>{labels.open}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={turnPrev}
              aria-label={labels.prev}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:scale-110 hover:border-foreground active:scale-95"
            >
              {isRtl ? (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <span className="min-w-14 text-center text-xs font-medium tabular-nums text-muted">
              <strong className="text-foreground">
                {String(pageIndex + 1).padStart(2, "0")}
              </strong>{" "}
              / {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={turnNext}
              disabled={pageIndex >= total - 1}
              aria-label={labels.next}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:scale-110 hover:border-foreground active:scale-95 disabled:opacity-35 disabled:hover:scale-100"
            >
              {isRtl ? (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={closeBook}
              aria-label={labels.close}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background text-muted transition-all duration-200 hover:scale-110 hover:border-foreground hover:text-foreground active:scale-95"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="text-xs text-muted" aria-live="polite">
        {isOpen ? labels.dragFlip : labels.dragOpen}
      </p>
    </div>
  );
}
