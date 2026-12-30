import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp, Pause, Play, RotateCcw, Star } from 'lucide-react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ActivityRing, type BotActivity, BotStatusMark } from './ActivityRing';
import { ApprovalCard, type ApprovalDecision } from './ApprovalCard';
import { BotMark } from './BotMark';
import { CAST, type CastId, JARVIS_HELPERS, JARVIS_SCRIPTS, SIGNUP_STEPS } from './demoData';
import { HelperTree } from './HelperTree';
import { StepChecklist } from './StepChecklist';
import { formatDuration, useDemoClock } from './useDemoClock';
import './workspace.css';

interface Chat {
  ask: string;
  answer: string;
  /** The next message the composer offers, and its reply. */
  next: string;
  reply: string;
}

const CHATS: Record<CastId, Chat> = {
  jarvis: {
    ask: 'Finish the new signup page. Rename the old API, run the tests and get a second look at the design.',
    answer: 'I split this between three helpers. You can watch them in the sidebar while I keep the plan here.',
    next: 'Is web-1 healthy enough to deploy today?',
    reply: 'Yes. All three services on web-1 are up, and the last hour has no errors.',
  },
  patch: {
    ask: 'The date picker skips the last day of the month.',
    answer: 'I found it: the month length is off by one. I am fixing it and adding a test for February.',
    next: 'Please cover leap years too.',
    reply: 'Done. The test now covers 28, 29, 30 and 31 days.',
  },
  scout: {
    ask: 'Get last month’s delivery dates from the supplier portal.',
    answer: 'The portal needs its saved login. May Browser Box fill it in?',
    next: 'Put the dates in a table, please.',
    reply: 'I will add a table with the order, the promised date and the delivery date.',
  },
  legal: {
    ask: 'Read the supply agreement and tell them what we need changed.',
    answer: 'Two clauses need a change. Here is the email, signed and ready for you to check.',
    next: 'Remind me on Friday if they have not replied.',
    reply: 'I will check on Friday morning and tell you either way.',
  },
};

const ORDER: CastId[] = ['jarvis', 'patch', 'scout', 'legal'];
const WAKE_MS = 1700;
const WORK_MS = 2400;

type Phase = 'ready' | 'waking' | 'working' | 'answered';

/** A small working copy of the app: the sidebar with its helper tree, a live chat and the composer. */
export function WorkspaceDemo() {
  const reducedMotion = useReducedMotion();
  const [ownPaused, setOwnPaused] = useState<boolean | null>(null);
  const paused = ownPaused ?? Boolean(reducedMotion);
  const seconds = useDemoClock(paused);
  const [active, setActive] = useState<CastId>('jarvis');
  const [turn, setTurn] = useState<{ bot: CastId; phase: Phase }>({ bot: 'jarvis', phase: 'ready' });
  const [decisions, setDecisions] = useState<Partial<Record<CastId, ApprovalDecision | null>>>({});
  const threadRef = useRef<HTMLDivElement>(null);

  const phase = turn.bot === active ? turn.phase : 'ready';
  const busy = phase === 'waking' || phase === 'working';
  const bot = CAST[active];
  const chat = CHATS[active];

  useEffect(() => {
    if (turn.phase !== 'waking' && turn.phase !== 'working') return;
    const waking = turn.phase === 'waking';
    const timer = window.setTimeout(
      () => setTurn({ bot: turn.bot, phase: waking ? 'working' : 'answered' }),
      waking ? WAKE_MS : WORK_MS,
    );
    return () => window.clearTimeout(timer);
  }, [turn]);

  // Keep the newest message in view, without moving the page itself.
  useEffect(() => {
    const thread = threadRef.current;
    if (thread && phase !== 'ready') thread.scrollTop = thread.scrollHeight;
  }, [phase]);

  function select(next: CastId) {
    if (next === active) return;
    setActive(next);
    setTurn({ bot: next, phase: 'ready' });
    // A chat opens afresh, and its card with it.
    setDecisions((all) => ({ ...all, [next]: null }));
  }

  function send(event: FormEvent) {
    event.preventDefault();
    if (!busy) setTurn({ bot: active, phase: phase === 'answered' ? 'ready' : 'waking' });
  }

  function decide(member: CastId) {
    return (decision: ApprovalDecision | null) => setDecisions((all) => ({ ...all, [member]: decision }));
  }

  function standing(member: CastId): { activity: BotActivity; line: string; time?: string } {
    if (turn.bot === member && turn.phase === 'waking') return { activity: 'idle', line: 'Waking up…' };
    if (turn.bot === member && turn.phase === 'working') return { activity: 'working', line: 'Working' };
    if (member === 'jarvis') return { activity: 'working', line: 'Its helpers are working' };
    if (member === 'patch') {
      if (turn.bot === member && turn.phase === 'answered') return { activity: 'answered', line: 'Fixed the date picker' };
      return { activity: 'working', line: 'Fixing the date picker', time: formatDuration(38 + seconds) };
    }
    if (decisions[member]) return { activity: 'answered', line: 'You decided' };
    return { activity: 'needsYou', line: member === 'scout' ? 'Asks for a login' : 'Has an email to check' };
  }

  const own = standing(active);
  let status = `${bot.name} is ready`;
  if (phase === 'waking') status = 'Waking up…';
  else if (phase === 'working') status = `${bot.name} is working`;
  else if (own.activity === 'needsYou') status = `${bot.name} waits for you`;
  else if (active === 'patch' && own.activity === 'working') status = own.line;
  const atWork = phase === 'working' || (active === 'patch' && own.activity === 'working');

  return (
    <div className="ws-demo" data-paused={paused ? '' : undefined}>
      <div className="ws-titlebar">
        <span className="ws-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <strong>SwarmHub</strong>
        <span className="ws-host">studio-server</span>
        <span className="ws-sample">Sample data</span>
        <button type="button" className="ws-button" data-kind="quiet" onClick={() => setOwnPaused(!paused)}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <div className="ws-columns">
        <nav className="ws-sidebar" aria-label="Bots in the sample workspace">
          <ul>
            {ORDER.map((member) => {
              const row = CAST[member];
              const state = standing(member);
              return (
                <li key={member}>
                  <button
                    type="button"
                    className="ws-bot"
                    aria-current={member === active ? 'true' : undefined}
                    onClick={() => select(member)}
                  >
                    <BotStatusMark look={row.look} activity={state.activity} size={30} />
                    <span className="ws-bot-text">
                      <span className="ws-bot-name">
                        {row.name}
                        {member === 'jarvis' && <Star role="img" aria-label="Main bot" />}
                      </span>
                      <span className="ws-bot-line" data-activity={state.activity}>
                        {state.line}
                      </span>
                    </span>
                    {state.time && <span className="ws-time">{state.time}</span>}
                  </button>
                  {member === 'jarvis' && (
                    <HelperTree
                      look={row.look}
                      parentName={row.name}
                      helpers={JARVIS_HELPERS}
                      scripts={JARVIS_SCRIPTS}
                      seconds={seconds}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <section className="ws-chat" aria-label={`Chat with ${bot.name}`}>
          <header className="ws-chat-head">
            <strong>{bot.name}</strong>
            <span>{bot.role}</span>
          </header>
          <div className="ws-thread" ref={threadRef} key={active} tabIndex={0} role="group" aria-label="Messages">
            <p className="ws-bubble">{chat.ask}</p>
            <div className="ws-reply">
              <BotMark {...bot.look} size={24} facesText />
              <div>
                <p>{chat.answer}</p>
                {active === 'jarvis' && (
                  <StepChecklist title="Finish the signup page" steps={SIGNUP_STEPS} initialDone={2} paused={paused} />
                )}
                {active === 'scout' && <ApprovalCard kind="vault" onDecide={decide('scout')} />}
                {active === 'legal' && <ApprovalCard kind="email" onDecide={decide('legal')} />}
              </div>
            </div>
            {phase !== 'ready' && <p className="ws-bubble">{chat.next}</p>}
            {phase === 'answered' && (
              <div className="ws-reply">
                <BotMark {...bot.look} size={24} facesText />
                <p>{chat.reply}</p>
              </div>
            )}
          </div>

          <form className="ws-composer" onSubmit={send}>
            <p className="ws-composer-status">
              <ActivityRing size={20} active={atWork}>
                <BotMark {...bot.look} size={20} pose={atWork ? 'working' : 'resting'} facesText />
              </ActivityRing>
              <span role="status" data-waking={phase === 'waking' ? '' : undefined}>
                {status}
              </span>
            </p>
            <div className="ws-composer-box">
              <span className="ws-composer-text" data-empty={phase === 'ready' ? undefined : ''}>
                {phase === 'ready' ? chat.next : `Message ${bot.name}`}
              </span>
              <button
                type="submit"
                className="ws-send"
                aria-disabled={busy}
                aria-label={phase === 'answered' ? 'Start this chat again' : 'Send the sample message'}
              >
                {phase === 'answered' ? <RotateCcw aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
