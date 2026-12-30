import { type ReactNode, useId, useState } from 'react';
import { CircleCheck, KeyRound, Mail, Undo2 } from 'lucide-react';
import { type CastMember, CAST } from './demoData';
import { BotMark } from './BotMark';

export type ApprovalDecision = 'sent' | 'saved' | 'dismissed' | 'allowed' | 'denied';

interface ShellProps {
  bot: CastMember;
  icon: ReactNode;
  kind: string;
  headline: string;
  /** What the card says once you have decided. */
  outcome: string | null;
  onUndo: () => void;
  actions: ReactNode;
  children: ReactNode;
}

/** The frame every approval shares: who asks, what for, and your buttons. */
function ApprovalShell({ bot, icon, kind, headline, outcome, onUndo, actions, children }: ShellProps) {
  const id = useId();
  return (
    <section className="ws-card" aria-labelledby={id} data-decided={outcome ? '' : undefined}>
      <header>
        <BotMark {...bot.look} size={26} pose={outcome ? 'resting' : 'needsYou'} />
        <div>
          <p className="ws-card-kind">
            {icon} {kind}
          </p>
          <h4 id={id}>{headline}</h4>
        </div>
      </header>
      {children}
      <div className="ws-card-status" role="status">
        {outcome && (
          <>
            <CircleCheck aria-hidden="true" /> {outcome}
          </>
        )}
      </div>
      <div className="ws-card-actions">
        {outcome ? (
          <button type="button" className="ws-button" onClick={onUndo}>
            <Undo2 aria-hidden="true" /> Try again
          </button>
        ) : (
          actions
        )}
      </div>
    </section>
  );
}

export interface ApprovalCardProps {
  kind: 'email' | 'vault';
  /** Called with your choice, and with null when you take it back. */
  onDecide?: (decision: ApprovalDecision | null) => void;
}

const EMAIL_OUTCOMES: Partial<Record<ApprovalDecision, string>> = {
  sent: 'Sent from studio@example.com',
  saved: 'Saved in Gmail',
  dismissed: 'Dismissed. Nothing was sent.',
};

const ACCESS = [
  { id: 'once', label: 'Allow once' },
  { id: 'repeated', label: 'Allow repeated use' },
  { id: 'permanent', label: 'Allow permanently' },
] as const;

type Access = (typeof ACCESS)[number]['id'];

export function ApprovalCard({ kind, onDecide }: ApprovalCardProps) {
  const [decision, setDecision] = useState<ApprovalDecision | null>(null);
  const [access, setAccess] = useState<Access>('once');
  const group = useId();

  function decide(next: ApprovalDecision | null) {
    setDecision(next);
    onDecide?.(next);
  }

  if (kind === 'email') {
    return (
      <ApprovalShell
        bot={CAST.legal}
        icon={<Mail aria-hidden="true" />}
        kind="Email draft"
        headline="Legal wrote an email for you to check"
        outcome={decision ? (EMAIL_OUTCOMES[decision] ?? null) : null}
        onUndo={() => decide(null)}
        actions={
          <>
            <button type="button" className="ws-button" data-kind="quiet" onClick={() => decide('dismissed')}>
              Dismiss
            </button>
            <button type="button" className="ws-button" onClick={() => decide('saved')}>
              Save as draft in Gmail
            </button>
            <button type="button" className="ws-button" data-kind="primary" onClick={() => decide('sent')}>
              Send
            </button>
          </>
        }
      >
        <dl className="ws-card-fields">
          <div>
            <dt>From</dt>
            <dd>studio@example.com</dd>
          </div>
          <div>
            <dt>To</dt>
            <dd>supplier@example.com</dd>
          </div>
          <div>
            <dt>Subject</dt>
            <dd>Two changes to the supply agreement</dd>
          </div>
        </dl>
        <div className="ws-card-body">
          <p>Hello,</p>
          <p>We are happy to sign once the notice period is 30 days and the renewal is no longer automatic. A marked copy is attached.</p>
          <p className="ws-signature">
            Kind regards,
            <br />
            The Studio team
            <br />
            studio@example.com
          </p>
        </div>
      </ApprovalShell>
    );
  }

  const chosen = ACCESS.find((option) => option.id === access) ?? ACCESS[0];
  return (
    <ApprovalShell
      bot={CAST.scout}
      icon={<KeyRound aria-hidden="true" />}
      kind="Vault request · Browser Box"
      headline="Scout asks to use a saved login"
      outcome={
        decision === 'allowed'
          ? `${chosen.label}: Browser Box fills the login`
          : decision === 'denied'
            ? 'Denied. Scout was told.'
            : null
      }
      onUndo={() => decide(null)}
      actions={
        <>
          <button type="button" className="ws-button" data-kind="quiet" onClick={() => decide('denied')}>
            Deny
          </button>
          <button type="button" className="ws-button" data-kind="primary" onClick={() => decide('allowed')}>
            {chosen.label}
          </button>
        </>
      }
    >
      <dl className="ws-card-fields">
        <div>
          <dt>Login</dt>
          <dd>Supplier portal</dd>
        </div>
        <div>
          <dt>Page</dt>
          <dd>portal.example.com</dd>
        </div>
        <div>
          <dt>Password</dt>
          <dd>
            <span aria-hidden="true">••••••••</span> <span className="ws-muted">hidden from Scout</span>
          </dd>
        </div>
      </dl>
      <fieldset className="ws-access" disabled={decision !== null}>
        <legend className="sr-only">Access</legend>
        {ACCESS.map((option) => (
          <label key={option.id}>
            <input type="radio" name={group} checked={access === option.id} onChange={() => setAccess(option.id)} />
            {option.label}
          </label>
        ))}
      </fieldset>
    </ApprovalShell>
  );
}
