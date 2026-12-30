import { useEffect, useState } from 'react';
import { Check, Circle, LoaderCircle, Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from '@/lib/useReducedMotion';

export interface StepChecklistProps {
  title: string;
  steps: string[];
  /** How many steps are done when the card appears. */
  initialDone?: number;
  /** Stops the card from outside; then it shows no button of its own. */
  paused?: boolean;
  className?: string;
}

const STEP_MS = 3600;

/** A bot's plan as it works through it: done, in progress, still to come. */
export function StepChecklist({ title, steps, initialDone = 1, paused, className = '' }: StepChecklistProps) {
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(initialDone);
  const [ownPaused, setOwnPaused] = useState<boolean | null>(null);
  const stopped = paused ?? ownPaused ?? Boolean(reducedMotion);
  const finished = done >= steps.length;

  useEffect(() => {
    if (stopped || finished) return;
    const timer = window.setTimeout(() => setDone((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [done, finished, stopped]);

  function press() {
    if (finished) {
      setDone(initialDone);
      setOwnPaused(false);
    } else {
      setOwnPaused(!stopped);
    }
  }

  return (
    <section className={`ws-steps ${className}`} aria-label={`Plan: ${title}`}>
      <header>
        <strong>{title}</strong>
        <span className="ws-steps-count">
          {Math.min(done, steps.length)} of {steps.length}
        </span>
        {(paused === undefined || (finished && !paused)) && (
          <button
            type="button"
            className="ws-icon-button"
            onClick={press}
            aria-label={finished ? 'Replay the steps' : stopped ? 'Play the steps' : 'Pause the steps'}
          >
            {finished ? <RotateCcw aria-hidden="true" /> : stopped ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        )}
      </header>
      <div className="ws-steps-bar" aria-hidden="true">
        <span style={{ width: `${(Math.min(done, steps.length) / steps.length) * 100}%` }} />
      </div>
      <ol>
        {steps.map((step, index) => {
          const state = index < done ? 'done' : index === done ? 'current' : 'pending';
          return (
            <li key={step} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
              {state === 'done' ? (
                <Check aria-hidden="true" />
              ) : state === 'current' ? (
                <LoaderCircle className="ws-spin" aria-hidden="true" />
              ) : (
                <Circle aria-hidden="true" />
              )}
              <span>{step}</span>
              <span className="sr-only">{state === 'done' ? ', done' : state === 'current' ? ', in progress' : ', to do'}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
