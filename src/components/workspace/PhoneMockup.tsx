import { type ReactNode } from 'react';
import { Bell, ChevronLeft, ChevronRight, KeyRound, ListChecks, Mail, MessagesSquare, Plus, Search, Settings, ShieldCheck } from 'lucide-react';
import { type BotActivity, BotStatusMark } from './ActivityRing';
import { BotMark } from './BotMark';
import { CAST, type CastId, SIGNUP_STEPS } from './demoData';
import './workspace.css';

export type PhoneScreen = 'chats' | 'conversation' | 'approvals' | 'settings';

const ROWS: { id: CastId; activity: BotActivity; line: string; time: string }[] = [
  { id: 'jarvis', activity: 'working', line: 'Its helpers are working', time: 'now' },
  { id: 'patch', activity: 'working', line: 'Fixing the date picker', time: '38s' },
  { id: 'scout', activity: 'needsYou', line: 'Asks for a login', time: '9:38' },
  { id: 'legal', activity: 'needsYou', line: 'Has an email to check', time: '9:31' },
];

function BotsScreen() {
  return (
    <>
      <div className="ph-title">
        Bots <Plus />
      </div>
      <div className="ph-search">
        <Search /> Search
      </div>
      {ROWS.map(({ id, activity, line, time }) => (
        <div key={id}>
          <div className="ph-row">
            <BotStatusMark look={CAST[id].look} activity={activity} size="2.7em" />
            <div>
              <b>{CAST[id].name}</b>
              <small>{line}</small>
            </div>
            <time>{time}</time>
          </div>
          {id === 'jarvis' && (
            <div className="ph-helpers">
              {(['tests', 'design'] as const).map((name) => (
                <div key={name} className="ph-row">
                  <BotStatusMark look={CAST.jarvis.look} activity="working" size="1.5em" />
                  <div>
                    <b>{name}</b>
                    <small>Working · {name === 'tests' ? 'Opus' : 'Gemini'}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </>
  );
}

function ConversationScreen() {
  return (
    <>
      <div className="ph-nav">
        <ChevronLeft />
        <BotMark {...CAST.jarvis.look} size="2em" pose="working" />
        <b>Jarvis</b>
      </div>
      <p className="ph-bubble">Finish the new signup page, please.</p>
      <p className="ph-text">I split this between three helpers. The plan is below.</p>
      <div className="ph-card">
        <b>Finish the signup page</b>
        {SIGNUP_STEPS.map((step, index) => (
          <div key={step} className="ph-step" data-state={index < 2 ? 'done' : index === 2 ? 'current' : 'pending'}>
            <i />
            {step}
          </div>
        ))}
      </div>
      <div className="ph-composer">
        <small>Its helpers are working</small>
        <div>Message Jarvis</div>
      </div>
    </>
  );
}

function ApprovalsScreen() {
  return (
    <>
      <div className="ph-title">Approvals</div>
      <div className="ph-card">
        <span className="ph-kind">
          <Mail /> Email draft · Legal
        </span>
        <b>Two changes to the supply agreement</b>
        <small>To supplier@example.com</small>
        <p>We are happy to sign once the notice period is 30 days.</p>
        <div className="ph-actions">
          <span>Edit &amp; Send</span>
          <span data-primary="">Send</span>
        </div>
      </div>
      <div className="ph-card">
        <span className="ph-kind">
          <KeyRound /> Vault request · Scout
        </span>
        <b>Supplier portal</b>
        <small>portal.example.com</small>
        <div className="ph-actions">
          <span>Deny</span>
          <span data-primary="">Allow once</span>
        </div>
      </div>
    </>
  );
}

function SettingsScreen() {
  const groups: [string, ReactNode][][] = [
    [
      ['studio-server', 'Connected'],
      ['Usage limits', <ChevronRight key="go" />],
    ],
    [
      ['Appearance', 'System'],
      ['Avatar motion', 'By context'],
      ['Notifications', <Bell key="bell" />],
    ],
  ];
  return (
    <>
      <div className="ph-title">Settings</div>
      {groups.map((rows, index) => (
        <div key={index} className="ph-card ph-group">
          {rows.map(([name, value]) => (
            <div key={name}>
              {name}
              <small>{value}</small>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

const TABS = [
  { label: 'Bots', icon: MessagesSquare, screens: ['chats', 'conversation'] },
  { label: 'Todos', icon: ListChecks, screens: [] },
  { label: 'Approvals', icon: ShieldCheck, screens: ['approvals'] },
  { label: 'Settings', icon: Settings, screens: ['settings'] },
] as const satisfies readonly { label: string; icon: typeof Mail; screens: readonly PhoneScreen[] }[];

export interface PhoneMockupProps {
  screen: PhoneScreen;
  /** Describes the drawing to a screen reader. */
  alt: string;
  /** The phone's height, as a CSS length; everything in it scales along. */
  height: string;
}

/** A drawing of the iPhone app. It is one picture to a screen reader, and nothing in it can be pressed. */
export function PhoneMockup({ screen, alt, height }: PhoneMockupProps) {
  return (
    <div className="ph" role="img" aria-label={alt} style={{ fontSize: `calc(${height} / 46)` }}>
      <div className="ph-screen" aria-hidden="true">
        <div className="ph-status">
          <span>9:41</span>
          <i />
          <span>5G</span>
        </div>
        <div className="ph-content">
          {screen === 'chats' && <BotsScreen />}
          {screen === 'conversation' && <ConversationScreen />}
          {screen === 'approvals' && <ApprovalsScreen />}
          {screen === 'settings' && <SettingsScreen />}
        </div>
        {screen !== 'conversation' && (
          <div className="ph-tabs">
            {TABS.map(({ label, icon: Icon, screens }) => (
              <span key={label} data-on={(screens as readonly PhoneScreen[]).includes(screen) ? '' : undefined}>
                <Icon />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
