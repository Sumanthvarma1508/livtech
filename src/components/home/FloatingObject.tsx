import type { CSSProperties, ReactNode } from "react";
import { Object3D, type ObjectKind } from "./Object3D";
import { cn } from "@/lib/utils/cn";

const ASPECT: Record<ObjectKind, string> = {
  sphere: "1 / 1",
  "sphere-cream": "1 / 1",
  "sphere-ink": "1 / 1",
  torus: "4 / 3",
  capsule: "1 / 2",
  cube: "20 / 21",
  cone: "20 / 22",
  coin: "1 / 1",
  "tile-code": "20 / 21",
  "tile-ai": "20 / 21",
  cursor: "20 / 21",
  sparkle: "1 / 1",
  dome: "22 / 14",
  cloud: "240 / 172",
  gear: "210 / 214",
  database: "200 / 224",
  chip: "210 / 214",
  phone: "130 / 230",
  shield: "200 / 226",
  "tile-terminal": "20 / 21",
};

export type FloatStyle = "bob" | "tilt" | "drift" | "breathe" | "sink";

type Props = {
  kind: ObjectKind;
  /** Optional transparent PNG/WebP render that replaces the built-in object. */
  src?: string;
  alt?: string;
  /** Absolute positioning + size, e.g. "left-[8%] top-[20%] w-[14vw]". */
  className?: string;
  style?: CSSProperties;
  /** Mouse-parallax depth: 0 = static, 1 = strongest. */
  depth?: number;
  float?: {
    style?: FloatStyle;
    /** seconds */
    duration?: number;
    /** seconds (negative starts mid-cycle so objects never move in lockstep) */
    delay?: number;
    /** px travel */
    amp?: number;
    /** degrees of sway */
    rot?: number;
  };
  /**
   * Scroll-linked movement across the parent section (scrubbed with GSAP).
   * y / x are in viewport units (vh / vw), r in degrees, s is the end scale.
   */
  scroll?: { y?: number; x?: number; r?: number; s?: number; start?: string };
  shadow?: boolean;
  hideOnMobile?: boolean;
  /** Plays the entrance animation on page load (hero); value is the delay in seconds. */
  intro?: number;
  /** Seconds per full turn for a slow continuous spin (e.g. a gear). */
  spin?: number;
  /** Custom object (e.g. a 3D logo tile) instead of a built-in kind; kind still sets the aspect ratio. */
  children?: ReactNode;
};

export function FloatingObject({
  kind,
  src,
  alt,
  className,
  style,
  depth = 0.5,
  float = {},
  scroll,
  shadow = true,
  hideOnMobile,
  intro,
  spin,
  children,
}: Props) {
  const { style: fs = "bob", duration = 7, delay = 0, amp = 18, rot = 6 } = float;
  const vars = {
    "--fo-dur": `${duration}s`,
    "--fo-delay": `${delay}s`,
    "--fo-amp": `${amp}px`,
    "--fo-rot": `${rot}deg`,
  } as CSSProperties;

  return (
    <div
      aria-hidden={alt ? undefined : true}
      className={cn("fo pointer-events-none absolute", hideOnMobile && "max-md:hidden", className)}
      style={{ aspectRatio: ASPECT[kind], ...style }}
      data-sy={scroll?.y}
      data-sx={scroll?.x}
      data-sr={scroll?.r}
      data-ss={scroll?.s}
      data-sstart={scroll?.start}
    >
      <div className="fo-mouse h-full w-full" data-depth={depth}>
        <div
          className={cn("fo-in relative h-full w-full", intro !== undefined && "fo-intro")}
          style={intro !== undefined ? { animationDelay: `${intro}s` } : undefined}
        >
          {shadow && <div className={`fo-shadow fo-shadow-${fs}`} style={vars} />}
          <div className={`fo-float fo-${fs} relative h-full w-full`} style={vars}>
            {spin ? (
              <div className="h-full w-full" style={{ animation: `spin-slow ${spin}s linear infinite` }}>
                {children ?? <Object3D kind={kind} src={src} alt={alt} />}
              </div>
            ) : (
              children ?? <Object3D kind={kind} src={src} alt={alt} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
