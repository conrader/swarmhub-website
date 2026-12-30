import { type CSSProperties } from 'react';
import { useTheme } from '@/lib/theme';
import { BOT_SHAPES, type BotShape, type BotShapeName } from './botShapes';

/** The app's eleven avatar colours; black turns white in the dark theme. */
export const BOT_COLOURS = {
  black: '#000000',
  brown: '#936439',
  red: '#FF263C',
  orange: '#FF6700',
  yellow: '#FF9800',
  green: '#00C972',
  cyan: '#00BCA6',
  blue: '#1084FE',
  violet: '#9159FE',
  magenta: '#FF309B',
  gray: '#777777',
} as const;

export type BotColourName = keyof typeof BOT_COLOURS;

/** A bot's pose is its state: eyes down at work, on you when it needs you, shut when asleep. */
export type BotPose = 'resting' | 'working' | 'needsYou' | 'asleep';

export interface BotLook {
  shape: BotShapeName;
  colour: BotColourName;
}

export interface BotMarkProps extends BotLook {
  /** Side of the square the mark stands in: pixels, or any CSS length. */
  size?: number | string;
  pose?: BotPose;
  /** Looks right, towards the row's text, while resting. */
  facesText?: boolean;
  /** Spoken name; without one the mark is decoration. */
  label?: string;
  className?: string;
}

/* The numbers below are the app's flat renderer at its rest pose. */
const DEG = Math.PI / 180;
const HALF_DEPTH = 15 * 0.65;
const FACE_RADIUS = 30;
const EYE_HALF_GAP = 12.5;
const SHADOW = 0.35;

type Hsl = [h: number, s: number, l: number];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const css = ([h, s, l]: Hsl) => `hsl(${h.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}%)`;
const mix = (a: Hsl, b: Hsl, t: number): Hsl => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shade(hex: string, dl: number, ds: number): Hsl {
  const [r, g, b] = channels(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d > 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return [h * 60, clamp01(s + ds - dl * 0.25) * 100, clamp01(l + dl) * 100];
}

function inkFor(hex: string): string {
  const [r, g, b] = channels(hex).map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.13 ? '#F7F5F2' : '#1E1A33';
}

function restPose(pose: BotPose, facesText: boolean) {
  if (pose === 'asleep') return { yaw: 0, pitch: -16 * DEG, roll: 6, y: 3, lookX: 0, lookY: 1 };
  if (pose === 'working') return { yaw: 0, pitch: -14.4 * DEG, roll: 0, y: 0, lookX: 0, lookY: 3.6 };
  const side = pose === 'resting' && facesText ? 1.2 : 0;
  return { yaw: 22 * DEG * side, pitch: 0, roll: 0, y: 0, lookX: 4.5 * side, lookY: 0 };
}

type Pose = ReturnType<typeof restPose>;

/** One copy of the outline, `z` of the way through the body (−1 far … 1 near). */
function sliceTransform(z: number, { yaw, pitch }: Pose, depth: number): string {
  const a = Math.cos(yaw);
  const b = Math.sin(yaw) * Math.sin(pitch);
  const d = Math.cos(pitch);
  const e = z * Math.sin(yaw) * depth - 50 * a;
  const f = -z * Math.cos(yaw) * Math.sin(pitch) * depth - 50 * b - 50 * d;
  return `matrix(${[a, b, 0, d, e, f].map((v) => v.toFixed(4)).join(' ')})`;
}

function Solid({ d, pose, depth, fills }: { d: string; pose: Pose; depth: number; fills: string[] }) {
  return fills.map((fill, i) => (
    <path key={i} d={d} fill={fill} transform={sliceTransform(-1 + (2 * i) / (fills.length - 1), pose, depth)} />
  ));
}

function Eye({ side, pose, shut, ink }: { side: -1 | 1; pose: Pose; shut: boolean; ink: string }) {
  const x = side * EYE_HALF_GAP + (shut ? 0 : pose.lookX);
  const y = 1 + (shut ? 0 : pose.lookY);
  const lon = Math.asin(Math.max(-1, Math.min(1, x / FACE_RADIUS))) + pose.yaw;
  const lat = Math.asin(Math.max(-1, Math.min(1, -y / FACE_RADIUS))) + pose.pitch;
  const m = [Math.cos(lon), 0, 0, Math.cos(lat), FACE_RADIUS * Math.sin(lon) * Math.cos(lat), -FACE_RADIUS * Math.sin(lat)];
  return (
    <g transform={`matrix(${m.map((v) => v.toFixed(4)).join(' ')})`}>
      <path
        className={shut ? undefined : 'ws-eye'}
        d={shut ? 'M-6 -0.9Q0 6.4 6 -0.9' : 'M0 1.1V-1.1'}
        fill="none"
        stroke={ink}
        strokeWidth={shut ? 4 : 12.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A bot's face, drawn as the Mac and iPhone apps draw it. */
export function BotMark({
  shape,
  colour,
  size = 32,
  pose = 'resting',
  facesText = false,
  label,
  className = '',
}: BotMarkProps) {
  const { theme } = useTheme();
  const body: BotShape = BOT_SHAPES[shape];
  const hex = colour === 'black' && theme === 'dark' ? '#FFFFFF' : BOT_COLOURS[colour];
  const far = shade(hex, -0.3 * SHADOW, 0.05 * SHADOW);
  const near = shade(hex, -0.12 * SHADOW, 0.03 * SHADOW);
  const back = css(mix(far, near, 0.25));
  const fills = [back, back, css(mix(far, near, 0.8)), css(near), hex];
  const rest = restPose(pose, facesText);
  const ink = inkFor(hex);

  return (
    <svg
      viewBox="-50 -50 100 100"
      className={`ws-mark ${className}`}
      data-pose={pose}
      style={{ width: size, height: size, '--ws-seed': `${-(body.d.length % 47) / 10}s` } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <g className="ws-mark-body">
        <g transform={`translate(0 ${rest.y}) rotate(${rest.roll})`}>
          {body.parts && <Solid d={body.parts} pose={rest} depth={HALF_DEPTH * 0.4} fills={fills} />}
          <Solid d={body.d} pose={rest} depth={HALF_DEPTH} fills={fills} />
          <g transform={`translate(${body.faceX - 50} ${body.faceY - 50}) scale(${body.faceScale})`}>
            <Eye side={-1} pose={rest} shut={pose === 'asleep'} ink={ink} />
            <Eye side={1} pose={rest} shut={pose === 'asleep'} ink={ink} />
          </g>
        </g>
      </g>
    </svg>
  );
}
