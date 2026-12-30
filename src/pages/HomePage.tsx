import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Bell, Calendar, CalendarDays, Check, Clipboard, ClipboardList, FolderOpen, Mail, Megaphone, MessageSquare, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { DownloadButton } from '@/components/layout';
import { type BotActivity, BotMark, BotStatusMark, CAST, WorkspaceDemo } from '@/components/workspace';
import './home.css';

const venues = [
  { name: 'North Hall', price: '£1,950', day: 'Tuesday', access: 'Step-free', seats: 35, includes: 'Room and projector' },
  { name: 'Riverside', price: '£1,740', day: 'Wednesday', access: 'Step-free', seats: 40, includes: 'Room and projector' },
  { name: 'Studio Loft', price: '£1,600', day: 'Tuesday', access: 'Stairs only', seats: 32, includes: 'Room only' },
] as const;

const helpers = [
  { bot: CAST.scout, task: 'Compare costs', detail: 'Checked prices and inclusions' },
  { bot: CAST.legal, task: 'Check requirements', detail: 'Checked capacity, dates and access' },
] as const;

type Day = 'Tuesday' | 'Wednesday';

function ReplyDraft({ draft }: { draft: string }) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus('Draft copied.');
    } catch {
      setCopyStatus('Select the draft text to copy it manually.');
    }
  }

  return (
    <div className="demo-draft">
      <h4>Reply draft for your review</h4>
      <p>{draft}</p>
      <button type="button" onClick={copyDraft}><Clipboard size={16} aria-hidden="true" /> Copy draft</button>
      <span role="status">{copyStatus}</span>
    </div>
  );
}

const DRAFT_MS = 1400;

function VenueDemo() {
  const reducedMotion = useReducedMotion();
  const [day, setDay] = useState<Day | null>(null);
  const [drafting, setDrafting] = useState(false);
  const jarvis: BotActivity = drafting ? 'working' : day ? 'answered' : 'needsYou';

  useEffect(() => {
    if (!drafting) return;
    const timer = window.setTimeout(() => setDrafting(false), DRAFT_MS);
    return () => window.clearTimeout(timer);
  }, [drafting, day]);

  function choose(next: Day) {
    setDay(next);
    setDrafting(!reducedMotion);
  }

  const venue = day === 'Tuesday' ? venues[0] : venues[1];
  const draft = day
    ? `Hi ${venue.name} team, could you hold ${day} for our 30-person workshop at the quoted rate of ${venue.price}? Please confirm the step-free entrance and let us know how long you can hold the date. Thanks!`
    : '';

  return (
    <section className="venue-demo home-width" id="how-it-works" aria-labelledby="demo-heading" tabIndex={-1}>
      <div className="demo-heading">
        <p className="home-kicker"><span /> Interactive example</p>
        <h2 id="demo-heading">Choose a venue for a team workshop.</h2>
        <p>Pick a day to see how the team’s recommendation and reply change.</p>
      </div>

      <div className="demo-window">
        <div className="demo-bar">
          <MessageSquare size={17} aria-hidden="true" />
          Workshop planning
          <span>Sample conversation</span>
        </div>

        <div className="demo-columns">
          <div className="demo-chat">
            <div className="demo-byline"><span className="demo-avatar avatar-you">Y</span> You</div>
            <blockquote>Compare these three venue quotes for our 30-person workshop. We have £2,000 and need step-free access. Recommend a venue and draft a reply for me to review.</blockquote>

            <details className="demo-quotes">
              <summary>View the three pasted quotes</summary>
              <ul>
                {venues.map((item) => (
                  <li key={item.name}><strong>{item.name}</strong> · {item.price} · {item.day} · {item.access} · {item.seats} seats · {item.includes}</li>
                ))}
              </ul>
            </details>

            <div className="demo-byline">
              <BotMark {...CAST.jarvis.look} size={28} facesText />
              {CAST.jarvis.name}
            </div>
            <p className="demo-message">Scout checked the costs and Legal verified the requirements. Two venues meet the brief, on different days.</p>
            <p className="sr-only" role="status">{day && !drafting ? `Recommended ${venue.name} on ${day} for ${venue.price}. Reply draft ready to review below.` : ''}</p>
          </div>

          <aside className="demo-sidebar" aria-label="Team progress and decision">
            <div className="demo-checklist">
              <h3><ClipboardList size={17} aria-hidden="true" /> Team checklist</h3>
              <ul>
                {helpers.map((helper) => (
                  <li key={helper.bot.name}>
                    <BotStatusMark look={helper.bot.look} activity="answered" size={28} />
                    <div><strong>{helper.bot.name} · {helper.task}</strong><small>{helper.detail}</small></div>
                    <Check size={17} className="demo-check" aria-hidden="true" />
                    <span className="sr-only">Complete</span>
                  </li>
                ))}
                <li>
                  <BotStatusMark look={CAST.jarvis.look} activity={jarvis} size={28} />
                  <div>
                    <strong>{CAST.jarvis.name} · Write the reply</strong>
                    <small>{drafting ? 'Writing the reply…' : day ? 'Ready for you to check' : 'Waits for your choice'}</small>
                  </div>
                  {day && !drafting && <Check size={17} className="demo-check" aria-hidden="true" />}
                </li>
              </ul>
            </div>

            <fieldset className="demo-decision">
              <legend><Bell size={16} aria-hidden="true" /> Needs Attention</legend>
              <p>Riverside is £1,740 and step-free. Its only available date is Wednesday. Keep Tuesday and recommend North Hall for £1,950, or switch to Wednesday for Riverside?</p>
              <div className="demo-options">
                {(['Tuesday', 'Wednesday'] as const).map((option) => (
                  <label key={option}>
                    <input type="radio" name="workshop-day" value={option} checked={day === option} onChange={() => choose(option)} />
                    {option === 'Tuesday' ? 'Keep Tuesday' : 'Switch to Wednesday'}
                  </label>
                ))}
              </div>
            </fieldset>
          </aside>

          {day && !drafting && (
            <section className="demo-result" aria-labelledby="recommendation">
              <h3 id="recommendation">Recommend {venue.name} for {day}</h3>
              <p>{venue.price} · {venue.seats} seats · Step-free access</p>
              <dl className="demo-comparison">
                {venues.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>{item.price} · {item.day} · {item.seats} seats</dd>
                    <dd>{item.access} · {item.includes}</dd>
                  </div>
                ))}
              </dl>
              <ReplyDraft key={draft} draft={draft} />
            </section>
          )}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    if (window.location.hash === '#open-source') {
      document.getElementById('open-source')?.scrollIntoView();
    }
  }, []);

  return (
    <div className="business-home">
      <section className="home-hero home-width" id="why-swarmhub" aria-labelledby="hero-heading">
        <h1 id="hero-heading">Give your AI team a job.<br className="hero-break" /> <em>Keep the final say.</em></h1>
        <p>Ask your team to pull together a weekly update, prepare a campaign brief, or compare supplier quotes. Follow the work in one conversation and make the decisions that need you.</p>
        <div className="home-actions">
          <a className="home-primary" href="#workspace">See how it works <ArrowDown size={17} aria-hidden="true" /></a>
          <DownloadButton variant="secondary" className="home-download" />
        </div>
        <p className="setup-note">macOS 14+ · Bring your AI provider login or API key. <a href="/setup/#models">See supported providers</a></p>
      </section>

      <section className="home-workspace home-width" id="workspace" aria-labelledby="workspace-heading" tabIndex={-1}>
        <div id="screens" className="home-anchor" />
        <div className="workspace-heading">
          <h2 id="workspace-heading">See who is working, and on what.</h2>
          <p>Pick a bot, peek into a helper’s terminal, or answer a request. This is a working sample of the app with made-up data.</p>
        </div>
        <WorkspaceDemo />
      </section>

      <VenueDemo />

      <section className="home-examples home-width" id="capabilities" aria-labelledby="examples-heading">
        <div id="together" className="home-anchor" />
        <h2 id="examples-heading">What else can you hand off?</h2>
        <div className="example-grid">
          <article className="example-card example-marketing">
            <p className="example-role"><Megaphone size={18} aria-hidden="true" /> Marketing</p>
            <h3>Prepare a campaign brief.</h3>
            <p>Share campaign notes and audience feedback. Get a one-page brief with suggested messages and a short list of decisions for the launch owner.</p>
          </article>
          <article className="example-card example-management">
            <p className="example-role"><CalendarDays size={18} aria-hidden="true" /> Management</p>
            <h3>Prepare the weekly update.</h3>
            <p>Share team updates. Get a summary of what moved, what slipped, and what needs a decision, ready to paste into the leadership update.</p>
          </article>
        </div>
        <a className="home-text-link" href="/features/">Explore SwarmHub features <ArrowRight size={17} aria-hidden="true" /></a>
      </section>

      <section className="home-integrations home-width" id="google-workspace" aria-labelledby="integrations-heading">
        <div className="integrations-panel">
          <p className="integrations-kicker"><span /> Optional Google Workspace integrations</p>
          <h2 id="integrations-heading">Connect Gmail, Drive, and Calendar—only when you want to.</h2>
          <p className="integrations-lead">
            SwarmHub works locally out of the box with no cloud accounts required. If you choose to connect Google Workspace, your AI team can help with mail, documents, and scheduling while you keep final approval.
          </p>

          <div className="integrations-grid">
            <article className="integration-card">
              <h3><Mail size={18} aria-hidden="true" /> Gmail</h3>
              <p>Read and search email messages and threads inside your workspace, create drafts, and send emails only with your explicit human approval.</p>
            </article>
            <article className="integration-card">
              <h3><FolderOpen size={18} aria-hidden="true" /> Google Drive</h3>
              <p>Read, search, create, update, and manage Google Drive files you request inside your workspace.</p>
            </article>
            <article className="integration-card">
              <h3><Calendar size={18} aria-hidden="true" /> Google Calendar</h3>
              <p>View your schedule and create, update, or manage calendar events when you ask.</p>
            </article>
          </div>

          <div className="integrations-privacy">
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <h3>Local-first storage &amp; stateless OAuth broker</h3>
              <p>
                Requested scopes cover Gmail (<code>gmail.readonly</code>, <code>gmail.compose</code>, <code>gmail.send</code>), Google Drive (<code>drive.readonly</code>, <code>drive</code>), Google Calendar (<code>calendar.readonly</code>, <code>calendar.events</code>), and <code>userinfo.email</code>.
              </p>
              <p>
                When you connect Google Workspace, <code>oauth.swarmhub.org</code> acts strictly as a stateless OAuth redirect and token-exchange broker (<code>no-store</code>): it exchanges and processes OAuth tokens strictly in transit to return them to your own workspace and never stores, logs, or retains token values or your mail, files, or calendar content. Google tokens and fetched workspace data stay strictly on your Mac or self-hosted workspace server, are never stored on SwarmHub servers, and are never used to train AI or ML models.
              </p>
              <a className="home-text-link" href="/privacy/">Read our Privacy Policy &amp; Google API disclosures <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="home-install home-width" id="download" aria-labelledby="install-heading">
        <div id="open-source" className="home-anchor" />
        <img src="/assets/app-icon.png" alt="" width={74} height={74} loading="lazy" />
        <div>
          <h2 id="install-heading">Set up your AI team on Mac.</h2>
          <p>SwarmHub is free and open source. It runs on macOS 14 or later and uses your supported AI provider login or API key.</p>
        </div>
        <div className="home-actions">
          <DownloadButton />
          <a className="home-text-link" href="/setup/">Read the setup guide <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </div>
  );
}
