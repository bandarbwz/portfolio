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
  type MotionValue,
  type ValueAnimationTransition,
} from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BookSpreadItem {
  id: string;
  category: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  credentialId?: string | null;
  credentialUrl?: string | null;
  image?: string | null;
}

export interface BookPageCurlProps {
  items: BookSpreadItem[];
  coverTitle: string;
  coverTagline: string;
  coverCredit: string;
  coverBadge: string;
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

const W = 320;
const H = 420;
const HIDDEN = "polygon(0px 0px, 0px 0px, 0px 0px)";
const OPEN_THRESHOLD = 0.35;
const HINT: [number, number] = [W - 54, H - 38];

const turnEase = { duration: 0.65, ease: [0.3, 0.1, 0.2, 1] } as const;
const hintSpring = { type: "spring", stiffness: 260, damping: 22 } as const;
const shiftSpring = { type: "spring", stiffness: 150, damping: 24 } as const;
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
  const depth = Math.min(1, distance / 80);
  const underLength = W * Math.abs(nx) + H * Math.abs(ny);
  const underStop = k - ((W / 2) * nx + (H / 2) * ny) + underLength / 2;
  const flapLength = 2 * W * Math.abs(nx) + H * Math.abs(ny);
  const flapStop = -(k - (H / 2) * ny) + flapLength / 2;

  return {
    coverClip: toPolygon(cover),
    flapClip: toPolygon(flap),
    flapTransform: `matrix(${a}, ${b}, ${c}, ${d}, ${e}, ${f})`,
    underShade: `linear-gradient(${angle}deg, rgba(0,0,0,${
      0.28 * depth
    }) ${underStop}px, rgba(0,0,0,0) ${underStop + 36}px)`,
    flapShade: `linear-gradient(${angle + 180}deg, rgba(0,0,0,${
      0.32 * depth
    }) ${flapStop}px, rgba(0,0,0,0) ${flapStop + 72}px)`,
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
}

function LeftImagePage({
  item,
  pageNumber,
  noImageTitle,
}: {
  item: BookSpreadItem;
  pageNumber: number;
  noImageTitle: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-l-xl bg-surface p-4 ring-1 ring-border sm:p-5">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-linear-to-l from-black/15 to-transparent" />
      <div className="flex items-center justify-between text-[11px] font-medium text-muted">
        <span className="truncate uppercase tracking-wider">{item.category}</span>
        <span className="tabular-nums">p. {pageNumber}</span>
      </div>

      <div className="relative mt-3 flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-border bg-background/70 p-2">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full rounded object-contain"
            draggable={false}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-muted">
              {noImageTitle}
            </span>
            <p className="font-display text-sm font-semibold text-foreground">
              {item.title}
            </p>
            <p className="text-xs text-muted">{item.date}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function RightTextPage({
  item,
  pageNumber,
  isRtl,
  viewCredentialLabel,
}: {
  item: BookSpreadItem;
  pageNumber: number;
  isRtl: boolean;
  viewCredentialLabel: string;
}) {
  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="relative flex h-full w-full flex-col overflow-hidden rounded-r-xl bg-surface p-5 ring-1 ring-border sm:p-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-linear-to-r from-black/15 to-transparent" />

      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-muted">
        <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-foreground">
          {item.category}
        </span>
        <span className="tabular-nums">{item.date}</span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
        {item.title}
      </h3>

      <p className="mt-1.5 text-xs font-medium text-muted">{item.issuer}</p>

      <div className="mt-4 h-px w-10 bg-foreground/40" />

      {item.description && (
        <p className="mt-4 text-xs leading-relaxed text-foreground/85 sm:text-sm">
          {item.description}
        </p>
      )}

      {item.credentialId && (
        <p className="mt-3 text-[11px] text-muted">
          ID:{" "}
          <span className="font-mono text-foreground">{item.credentialId}</span>
        </p>
      )}

      <div className="mt-auto flex items-center justify-between pt-4">
        {item.credentialUrl ? (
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
        ) : (
          <span />
        )}
        <span className="text-[11px] tabular-nums text-muted">
          p. {pageNumber}
        </span>
      </div>
    </div>
  );
}

export function BookPageCurl({
  items,
  coverTitle,
  coverTagline,
  coverCredit,
  coverBadge,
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
  const drag = useRef<DragState | null>(null);
  const interacted = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [turningDir, setTurningDir] = useState<"cover" | "next" | "prev">(
    "cover"
  );
  const [isAnimating, setIsAnimating] = useState(false);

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
  const nextItem =
    turningDir === "next" && pageIndex + 1 < total
      ? items[pageIndex + 1]
      : turningDir === "prev" && pageIndex > 0
      ? items[pageIndex - 1]
      : null;

  const moveCorner = (
    target: Point,
    transition: ValueAnimationTransition<number>,
    liftY?: number,
    onDone?: () => void
  ) => {
    const [x, y] = constrain(px.get(), py.get());
    px.set(x);
    py.set(y);
    const anim = animate(px, target[0], transition);
    animate(
      py,
      liftY === undefined ? [y, target[1]] : [y, liftY, target[1]],
      transition
    );
    anim.then(() => {
      onDone?.();
    });
  };

  const openBook = () => {
    if (isAnimating || isOpen) return;
    setTurningDir("cover");
    setIsAnimating(true);
    setIsOpen(true);
    animate(shift, 0, reduce ? tween : shiftSpring);
    moveCorner(
      [-W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.72,
      () => {
        setIsAnimating(false);
      }
    );
  };

  const closeBook = () => {
    if (isAnimating || !isOpen) return;
    setTurningDir("cover");
    setIsAnimating(true);
    px.set(-W);
    py.set(H);
    animate(shift, -W / 2, reduce ? tween : shiftSpring);
    moveCorner(
      [W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.72,
      () => {
        setIsOpen(false);
        setPageIndex(0);
        setIsAnimating(false);
      }
    );
  };

  const turnNext = () => {
    if (isAnimating) return;
    if (!isOpen) {
      openBook();
      return;
    }
    if (pageIndex >= total - 1) return;
    setTurningDir("next");
    setIsAnimating(true);
    px.set(W);
    py.set(H);
    moveCorner(
      [-W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.74,
      () => {
        setPageIndex((p) => Math.min(total - 1, p + 1));
        setTurningDir("cover");
        px.set(-W);
        py.set(H);
        setIsAnimating(false);
      }
    );
  };

  const turnPrev = () => {
    if (isAnimating || !isOpen) return;
    if (pageIndex === 0) {
      closeBook();
      return;
    }
    setTurningDir("prev");
    setIsAnimating(true);
    px.set(-W);
    py.set(H);
    moveCorner(
      [W, H],
      reduce ? tween : turnEase,
      reduce ? undefined : H * 0.74,
      () => {
        setPageIndex((p) => Math.max(0, p - 1));
        setTurningDir("cover");
        px.set(-W);
        py.set(H);
        setIsAnimating(false);
      }
    );
  };

  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(() => {
      if (interacted.current || isOpen) return;
      animate(px, [W, HINT[0], HINT[0], W], {
        duration: 1.6,
        times: [0, 0.3, 0.6, 1],
      });
      animate(py, [H, HINT[1], HINT[1], H], {
        duration: 1.6,
        times: [0, 0.3, 0.6, 1],
      });
    }, 700);
    return () => clearTimeout(timer);
  }, [reduce, px, py, isOpen]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isAnimating) return;
    const stage = stageRef.current;
    if (!stage) return;
    interacted.current = true;
    stage.setPointerCapture(event.pointerId);

    const rect = stage.getBoundingClientRect();
    const scale = rect.width / (W * 2);
    const localX = (event.clientX - rect.left) / scale;

    if (!isOpen) {
      setTurningDir("cover");
      const [x, y] = constrain(px.get(), py.get());
      px.stop();
      py.stop();
      px.set(x);
      py.set(y);
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [x, y],
        scale,
        mode: "cover",
      };
      return;
    }

    // Open book: dragging left half curls previous / closes, dragging right half curls next
    if (localX < W) {
      const mode = pageIndex === 0 ? "cover" : "prev";
      setTurningDir(mode);
      px.set(-W);
      py.set(H);
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [-W, H],
        scale,
        mode,
      };
    } else if (pageIndex < total - 1) {
      setTurningDir("next");
      px.set(W);
      py.set(H);
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin: [W, H],
        scale,
        mode: "next",
      };
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    px.set(state.origin[0] + (event.clientX - state.startX) / state.scale);
    py.set(state.origin[1] + (event.clientY - state.startY) / state.scale);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    drag.current = null;
    const [x] = constrain(px.get(), py.get());

    const moved = Math.hypot(
      event.clientX - state.startX,
      event.clientY - state.startY
    );

    if (moved < 8) {
      // Tap/click fallback
      if (!isOpen) openBook();
      else if (state.mode === "next") turnNext();
      else turnPrev();
      return;
    }

    if (state.mode === "cover") {
      const shouldOpen = !isOpen
        ? x < W * OPEN_THRESHOLD
        : x < -W * OPEN_THRESHOLD;
      if (shouldOpen) openBook();
      else {
        setIsAnimating(true);
        animate(shift, -W / 2, reduce ? tween : shiftSpring);
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setIsOpen(false);
          setPageIndex(0);
          setIsAnimating(false);
        });
      }
    } else if (state.mode === "next") {
      if (x < W * OPEN_THRESHOLD) {
        setIsAnimating(true);
        moveCorner([-W, H], reduce ? tween : turnEase, undefined, () => {
          setPageIndex((p) => Math.min(total - 1, p + 1));
          setTurningDir("cover");
          px.set(-W);
          py.set(H);
          setIsAnimating(false);
        });
      } else {
        setIsAnimating(true);
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("cover");
          px.set(-W);
          py.set(H);
          setIsAnimating(false);
        });
      }
    } else if (state.mode === "prev") {
      if (x > -W * OPEN_THRESHOLD) {
        setIsAnimating(true);
        moveCorner([W, H], reduce ? tween : turnEase, undefined, () => {
          setPageIndex((p) => Math.max(0, p - 1));
          setTurningDir("cover");
          px.set(-W);
          py.set(H);
          setIsAnimating(false);
        });
      } else {
        setIsAnimating(true);
        moveCorner([-W, H], reduce ? tween : turnEase, undefined, () => {
          setTurningDir("cover");
          px.set(-W);
          py.set(H);
          setIsAnimating(false);
        });
      }
    }
  };

  const handleHover = (
    event: PointerEvent<HTMLDivElement>,
    entering: boolean
  ) => {
    if (event.pointerType !== "mouse" || drag.current || isOpen || isAnimating)
      return;
    moveCorner(entering ? HINT : [W, H], reduce ? tween : hintSpring);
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

  // Determine what sits on the static Left & Right pages vs the curling sheet
  const leftBaseItem =
    turningDir === "prev" && nextItem ? nextItem : currentItem;
  const leftBaseNum =
    turningDir === "prev" && nextItem
      ? (pageIndex - 1) * 2 + 1
      : pageIndex * 2 + 1;

  const rightBaseItem =
    turningDir === "next" && nextItem ? nextItem : currentItem;
  const rightBaseNum =
    turningDir === "next" && nextItem
      ? (pageIndex + 1) * 2 + 2
      : pageIndex * 2 + 2;

  const sheetFrontItem =
    turningDir === "next"
      ? currentItem
      : turningDir === "prev" && nextItem
      ? nextItem
      : null;
  const sheetFrontNum =
    turningDir === "next" ? pageIndex * 2 + 2 : pageIndex * 2;

  const sheetBackItem =
    turningDir === "next" && nextItem
      ? nextItem
      : turningDir === "prev"
      ? currentItem
      : currentItem;
  const sheetBackNum =
    turningDir === "next" && nextItem
      ? (pageIndex + 1) * 2 + 1
      : pageIndex * 2 + 1;

  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 overflow-x-clip py-4">
      <div className="flex w-full justify-center overflow-visible">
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
          onPointerEnter={(event) => handleHover(event, true)}
          onPointerLeave={(event) => handleHover(event, false)}
          onKeyDown={handleKeyDown}
          style={{ width: W * 2, height: H }}
          className="relative origin-top scale-[0.54] cursor-grab touch-none rounded-2xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background active:cursor-grabbing sm:scale-75 md:scale-100"
        >
          <motion.div style={{ x: shift }} className="absolute inset-0">
            {/* Left base page (visible once cover opens) */}
            {isOpen && (
              <div
                style={{ width: W, height: H }}
                className="absolute top-0 left-0"
              >
                <div className="absolute inset-0 -translate-x-1 translate-y-1 rounded-l-xl bg-border/60 ring-1 ring-border" />
                <LeftImagePage
                  item={leftBaseItem}
                  pageNumber={leftBaseNum}
                  noImageTitle={labels.noImageTitle}
                />
              </div>
            )}

            {/* Right page stack */}
            <div
              style={{ left: W, width: W, height: H }}
              className="absolute top-0"
            >
              {/* Page block edge */}
              <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-r-xl bg-border/60 ring-1 ring-border" />

              {/* Underlying right page */}
              <RightTextPage
                item={rightBaseItem}
                pageNumber={rightBaseNum}
                isRtl={isRtl}
                viewCredentialLabel={labels.viewCredential}
              />

              {/* Shadow cast on underlying right page */}
              <motion.div
                aria-hidden
                style={{ backgroundImage: underShade }}
                className="pointer-events-none absolute inset-0 rounded-r-xl"
              />

              {/* Curling front surface: Cover (when cover mode) or current Right page (when turning inside) */}
              {turningDir === "cover" ? (
                <motion.div
                  style={{ clipPath: coverClip }}
                  className="absolute inset-0 overflow-hidden rounded-l-sm rounded-r-2xl bg-[#171615] text-[#ebe6dc] ring-1 ring-white/15 ring-inset"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-black/60" />
                  <div className="absolute inset-y-0 left-0 w-3.5 bg-linear-to-r from-black/50 via-white/10 to-transparent" />

                  <div className="absolute inset-x-7 top-7 flex flex-col gap-0.5 text-[11px] tracking-[0.18em] text-white/55 uppercase">
                    <span>{coverTagline}</span>
                  </div>

                  <span className="absolute top-24 left-7 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/85">
                    {coverBadge}
                  </span>

                  <div className="absolute inset-x-7 bottom-7 flex flex-col gap-2.5">
                    <div className="h-0.5 w-10 rounded-full bg-white/70" />
                    <p className="font-display text-2xl font-bold leading-tight tracking-tight text-white">
                      {coverTitle}
                    </p>
                    <p className="text-[11px] tracking-[0.2em] text-white/55 uppercase">
                      {coverCredit}
                    </p>
                  </div>
                </motion.div>
              ) : (
                sheetFrontItem && (
                  <motion.div
                    style={{ clipPath: coverClip }}
                    className="absolute inset-0 overflow-hidden rounded-r-xl"
                  >
                    <RightTextPage
                      item={sheetFrontItem}
                      pageNumber={sheetFrontNum}
                      isRtl={isRtl}
                      viewCredentialLabel={labels.viewCredential}
                    />
                  </motion.div>
                )
              )}

              {/* Folded flap (back of the curling page -> Left Image Page!) */}
              <motion.div
                style={{ clipPath: flapClip }}
                className="pointer-events-none absolute inset-0"
              >
                <motion.div
                  style={{
                    transform: flapTransform,
                    transformOrigin: "0 0",
                    width: W,
                    height: H,
                  }}
                  className="absolute inset-0 overflow-hidden rounded-l-xl"
                >
                  <LeftImagePage
                    item={sheetBackItem}
                    pageNumber={sheetBackNum}
                    noImageTitle={labels.noImageTitle}
                  />
                </motion.div>
                <motion.div
                  aria-hidden
                  style={{
                    backgroundImage: flapShade,
                    left: -W,
                    width: W * 2,
                  }}
                  className="absolute inset-y-0"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Controls & pagination */}
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="-mt-40 flex flex-wrap items-center justify-center gap-3 sm:-mt-20 md:mt-2"
      >
        {!isOpen ? (
          <button
            type="button"
            onClick={openBook}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-90"
          >
            <span>{labels.open}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={turnPrev}
              disabled={isAnimating}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground disabled:opacity-40"
            >
              {isRtl ? (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{labels.prev}</span>
            </button>

            <span className="min-w-16 text-center text-xs font-medium tabular-nums text-muted">
              <strong className="text-foreground">
                {String(pageIndex + 1).padStart(2, "0")}
              </strong>{" "}
              / {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={turnNext}
              disabled={isAnimating || pageIndex >= total - 1}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground disabled:opacity-40"
            >
              <span>{labels.next}</span>
              {isRtl ? (
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={closeBook}
              disabled={isAnimating}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-foreground hover:text-foreground disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{labels.close}</span>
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
