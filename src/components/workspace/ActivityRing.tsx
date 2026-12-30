import { type ReactNode } from 'react';
import { Check, CircleAlert, Square } from 'lucide-react';
import { BotMark, type BotLook, type BotPose } from './BotMark';

export type BotActivity = 'working' | 'answered' | 'needsYou' | 'ended' | 'idle';

const DOTS = 14;
const LINE = 1.75;
const ROOM = 3.5;

const POSES: Record<BotActivity, BotPose> = {
  working: 'working',
  answered: 'resting',
  needsYou: 'needsYou',
  ended: 'asleep',
  idle: 'resting',
};

/** The slowly turning ring of dots that means "working". It stands outside its content, so rows stay in line. */
export function ActivityRing({ size, children, active = true }: { size: number | string; children: ReactNode; active?: boolean }) {
  const side = typeof size === 'number' ? `${size}px` : size;
  const nominal = typeof size === 'number' ? size : 28;
  const diameter = nominal + 2 * ROOM;
  const radius = (diameter - LINE) / 2;
  const step = (2 * Math.PI * radius) / DOTS;
  return (
    <span className="ws-ring-box" style={{ width: size, height: size }}>
      {children}
      {active && (
        <svg
          className="ws-ring"
          viewBox={`0 0 ${diameter} ${diameter}`}
          style={{
            width: `calc(${side} * ${diameter / nominal})`,
            height: `calc(${side} * ${diameter / nominal})`,
            inset: `calc(${side} * ${-ROOM / nominal})`,
          }}
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={LINE}
            strokeLinecap="round"
            strokeDasharray={`0.01 ${(step - 0.01).toFixed(4)}`}
          />
        </svg>
      )}
    </span>
  );
}

/** A bot's mark with its state: the ring while it works, otherwise a badge with its own symbol on the corner. */
export function BotStatusMark({ look, activity, size = 28 }: { look: BotLook; activity: BotActivity; size?: number | string }) {
  const badge =
    activity === 'answered' ? <Check /> : activity === 'needsYou' ? <CircleAlert /> : activity === 'ended' ? <Square /> : null;
  return (
    <ActivityRing size={size} active={activity === 'working'}>
      <BotMark {...look} size={size} pose={POSES[activity]} facesText />
      {badge && (
        <span className="ws-badge" data-activity={activity} aria-hidden="true">
          {badge}
        </span>
      )}
    </ActivityRing>
  );
}
