import { useId, useState } from 'react';
import { ChevronDown, CircleDotDashed, SquareTerminal } from 'lucide-react';
import { BotStatusMark } from './ActivityRing';
import { type BotLook } from './BotMark';
import { type HelperRow, type ScriptRow } from './demoData';
import { formatDuration } from './useDemoClock';

export interface HelperTreeProps {
  /** The parent bot; its helpers wear its face. */
  look: BotLook;
  parentName: string;
  helpers: HelperRow[];
  scripts?: ScriptRow[];
  /** Seconds since the demo opened; running rows count on from their own time. */
  seconds: number;
  className?: string;
}

/** The nested rows under a bot in the sidebar: its helpers, then the scripts it left running. */
export function HelperTree({ look, parentName, helpers, scripts = [], seconds, className = '' }: HelperTreeProps) {
  const [open, setOpen] = useState(true);
  const [peek, setPeek] = useState<string | null>(null);
  const baseId = useId();

  return (
    <div className={`ws-tree ${className}`}>
      <button
        type="button"
        className="ws-tree-toggle"
        aria-expanded={open}
        aria-controls={`${baseId}-rows`}
        onClick={() => setOpen((value) => !value)}
      >
        <ChevronDown aria-hidden="true" />
        {helpers.length} helpers{scripts.length > 0 && `, ${scripts.length} script`}
      </button>
      <ul id={`${baseId}-rows`} hidden={!open} aria-label={`Helpers and scripts of ${parentName}`}>
        {helpers.map((helper) => {
          const working = helper.activity === 'working';
          const peeking = peek === helper.id;
          return (
            <li key={helper.id} className="ws-helper">
              <div className="ws-helper-row">
                <BotStatusMark look={look} activity={helper.activity} size={18} />
                <div className="ws-helper-text">
                  <span className="ws-helper-name">{helper.name}</span>
                  <span className="ws-helper-state">
                    {helper.state} · <span className="ws-model">{helper.model}</span>
                  </span>
                </div>
                <span className="ws-time">{formatDuration(helper.elapsed + (working ? seconds : 0))}</span>
                <button
                  type="button"
                  className="ws-peek"
                  aria-label={`Terminal of ${helper.name}`}
                  title="Peek at the terminal"
                  aria-expanded={peeking}
                  aria-controls={`${baseId}-${helper.id}`}
                  onClick={() => setPeek(peeking ? null : helper.id)}
                >
                  <SquareTerminal aria-hidden="true" />
                </button>
              </div>
              <pre id={`${baseId}-${helper.id}`} className="ws-terminal" hidden={!peeking}>
                {helper.terminal.join('\n')}
              </pre>
            </li>
          );
        })}
        {scripts.map((script) => (
          <li key={script.id} className="ws-helper">
            <div className="ws-helper-row">
              <CircleDotDashed className="ws-script-icon" aria-hidden="true" />
              <span className="ws-script-label">{script.label}</span>
              <span className="ws-time">{formatDuration(script.elapsed + seconds)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
