// Browser-only SwarmHub workspace walkthrough showcasing the refreshed visual system and features.
(function () {
  const shell = document.getElementById('workspace-shell');
  if (!shell) return;

  const bots = {
    jarvis: {
      name: 'Jarvis',
      star: true,
      role: 'Main bot · Coordinator',
      shortRuntime: 'Claude',
      models: ['Claude · Sonnet', 'Codex · Sol', 'OpenCode · DeepSeek'],
      modelIndex: 0,
      ctxPct: 42,
      spend: 'Subscription',
      approvalLevel: 'Ask risky actions',
      reviewer: 'You (main bot)',
      rules: ['Allow bot creation for routine roles', 'Ask before money/deploy bots'],
      routines: [{ title: 'Skillshare sync check', meta: 'Daily · 09:00 · In sync' }],
      shape: 'squircle',
      color: '#34d399',
      eyeColor: '#0c1914',
      about: 'Primary bot on Studio server. Coordinates specialists, proposes sensitive bots for approval, and dispatches helpers.',
      skills: ['Bot management', 'Release checklist', 'Brand voice', 'GitHub'],
      projects: ['web-1 · /srv/shop', 'web-1 · /srv/docs'],
      activity: [
        { title: 'Delegated rename helper', meta: 'Answered · 14 call sites · 41s' },
        { title: 'Proposed Payments bot', meta: 'Waiting in Inbox' },
        { title: 'Synced 9 skills across Claude & Codex', meta: 'Studio server · In sync' }
      ]
    },
    patch: {
      name: 'Patch',
      star: false,
      role: 'Releases & pull requests',
      shortRuntime: 'Codex',
      models: ['Codex · Sol', 'Claude · Sonnet', 'Antigravity · Beta'],
      modelIndex: 0,
      ctxPct: 34,
      spend: 'Subscription',
      approvalLevel: 'Ask reviewer (Scout)',
      reviewer: 'Scout · Claude',
      rules: ['Allow swift test in /srv/shop (1h)', 'Ask reviewer before deploys'],
      routines: [{ title: 'Watch PR #142 CI checks', meta: 'Zero idle tokens · Active' }],
      shape: 'circle',
      color: '#60a5fa',
      eyeColor: '#0e1726',
      about: 'Drafts release notes, watches pull requests for CI failures, inspects UI screenshots, and runs commands with live steps.',
      skills: ['Changelog', 'Code review', 'Test runner'],
      projects: ['web-1 · /srv/shop', 'local · ~/code/swarmhub'],
      activity: [
        { title: 'Watching PR #142', meta: 'Polling CI without model turns' },
        { title: 'Asked Scout to review fix', meta: 'Cross-model check passed' }
      ]
    },
    scout: {
      name: 'Scout',
      star: false,
      role: 'Research, briefs & reviewer',
      shortRuntime: 'Claude',
      models: ['Claude · Sonnet', 'OpenCode · Qwen', 'Codex · Sol'],
      modelIndex: 0,
      ctxPct: 28,
      spend: 'Subscription',
      approvalLevel: 'Ask risky actions',
      reviewer: 'You',
      rules: ['Read-only across connected projects', 'Publish Morning Brief Page'],
      routines: [{ title: 'Morning brief', meta: 'Weekdays · 08:55 · Published Page' }],
      shape: 'blob',
      color: '#a78bfa',
      eyeColor: '#171126',
      about: 'Audits Patch’s commands as a cross-model reviewer, runs scheduled morning briefs, and publishes searchable Pages.',
      skills: ['Researcher', 'Writing plainly', 'Meeting minutes'],
      projects: ['web-1 · /srv/docs'],
      activity: [
        { title: 'Reviewed Patch’s test command', meta: 'Approved under scoped rule' },
        { title: 'Published Morning Brief Page', meta: 'Routine · 08:55 · Library' }
      ]
    },
    legal: {
      name: 'Legal',
      star: false,
      role: 'Contracts & licensing',
      shortRuntime: 'OpenCode',
      models: ['OpenCode · DeepSeek', 'Claude · Sonnet'],
      modelIndex: 0,
      ctxPct: 14,
      spend: '$0.06 / $2.00 cap',
      approvalLevel: 'Ask everything',
      reviewer: 'You',
      rules: ['Read-only documents', 'Ask before outbound drafts'],
      routines: [{ title: 'No active routines', meta: 'On-demand · Idle' }],
      shape: 'drop',
      color: '#2dd4bf',
      eyeColor: '#0c1d1c',
      about: 'Created by Jarvis for contract reviews. Runs on DeepSeek via OpenCode with a strict $2.00 session spend cap.',
      skills: ['PDF forms', 'Writing plainly'],
      projects: ['Saved documents'],
      activity: [
        { title: 'Created by Jarvis', meta: 'CLI signed in · Studio server' }
      ]
    }
  };

  const helpers = {
    tests: {
      name: 'tests',
      parent: 'jarvis',
      model: 'Claude · Haiku',
      status: 'Working · 1m 12s',
      running: true,
      task: 'Run `CSVReaderTests` and isolate the blank-title assertion failure in `Sources/Importer/`.',
      steps: [
        { label: 'Reading a file', code: 'Sources/Importer/CSVReader.swift' },
        { label: 'Running command · 1m 12s', code: 'swift test --filter CSVReaderTests' }
      ],
      reply: 'Reproduced failure on line 84 of `CSVReader.swift`: whitespace-only titles bypass the empty check.',
      terminal: '$ swift test --filter CSVReaderTests\nTest Suite \'CSVReaderTests\' started\n✖ testEmptyTitle failed — expected throw, got Title("   ")\n● Running follow-up check (1m 12s)…'
    },
    rename: {
      name: 'rename',
      parent: 'jarvis',
      model: 'Codex · Sol',
      status: 'Answered · 41s',
      running: false,
      task: 'Rename `fetchAll` to `loadAll` everywhere in `Sources/`.',
      steps: [
        { label: 'Reading a file', code: 'fetchAll' },
        { label: 'Editing a file', code: 'Sources/Importer/CSVReader.swift' },
        { label: 'Running command', code: 'swift build' }
      ],
      reply: 'Renamed 14 call sites across 6 files (`CSVReader.swift`, `ImportQueue.swift`, and 4 tests); `swift build` passed.',
      terminal: '$ swift build\nBuild complete! (3.42s)\n* Worked for 41s · 14 call sites updated'
    }
  };

  const inboxItems = [
    {
      id: 'inbox-ci-cmd',
      bot: 'patch',
      kind: 'Scoped permission · Reviewed by Scout',
      time: '1m ago',
      title: 'Run `swift test --filter ImporterTests` in `/srv/shop`',
      detail: 'Cross-model review by Scout (Claude): safe local test command, zero outbound network or destructive writes.',
      primary: 'Allow once',
      scoped: 'Always allow in /srv/shop',
      secondary: 'Decline',
      resolvedPrimary: 'Allowed once · 28 tests passed',
      resolvedScoped: 'Saved scoped rule · Allowed in /srv/shop',
      resolvedSecondary: 'Declined · command skipped'
    },
    {
      id: 'inbox-payments-bot',
      bot: 'jarvis',
      kind: 'New bot proposal · Sensitive role',
      time: '4m ago',
      title: 'Create `Payments` bot (prepares supplier invoices)',
      detail: 'Jarvis paused creation automatically because this role touches billing. Requires explicit approval before every action.',
      primary: 'Create bot',
      secondary: 'Not now',
      resolvedPrimary: 'Payments created · Ask everything enabled',
      resolvedSecondary: 'Dismissed · Legal remains active'
    }
  ];

  const scenarios = {
    release: {
      bot: 'patch',
      nextLabels: ['Next: Hand off to Scout →', 'Next: Read Patch’s draft →', 'Replay walkthrough'],
      steps: [
        {
          messages: [
            { type: 'user', text: 'Patch, turn the three changes in this build into release notes.' },
            {
              type: 'bot',
              bot: 'patch',
              time: 'Just now',
              text: 'I’ll inspect the tag diff and ask Scout to verify what changed for users, then draft the notes for your review.',
              steps: {
                summary: '2 steps · 6s',
                cmd: 'git log v0.8.139..HEAD --oneline',
                items: [
                  { label: 'Reading commits', code: 'git log v0.8.139..HEAD --oneline' },
                  { label: 'Messaging teammate', code: '@Scout verify user-facing changes' }
                ]
              }
            }
          ]
        },
        {
          messages: [
            { type: 'handoff', text: 'Patch handed off diff verification to Scout' },
            {
              type: 'bot',
              bot: 'scout',
              time: '12s',
              text: 'Verified all three updates: unified `Inbox` triage, multimodal screenshot input, and scheduled `Routines` synced natively to Mac.',
              steps: {
                summary: '3 steps · 11s',
                cmd: 'swift test --filter ReleaseNotesTests',
                items: [
                  { label: 'Reading a file', code: 'docs/CHANGELOG.md' },
                  { label: 'Checking docs', code: 'docs/FEATURES.md' },
                  { label: 'Running command', code: 'swift test --filter ReleaseNotesTests' }
                ]
              }
            }
          ]
        },
        {
          messages: [
            {
              type: 'bot',
              bot: 'patch',
              time: '24s',
              text: 'Here is the release note draft for your review.',
              artifact: {
                title: 'v0.8.140 release notes',
                tag: 'Draft · Page',
                lines: [
                  'Paste screenshots straight into Claude Code, Codex, Antigravity CLI (beta), or OpenCode.',
                  'Triage pending approvals and proposals from one unified `Inbox`.',
                  'Run scheduled `Routines` and keep `/goal` loops within spend caps.'
                ]
              },
              action: {
                title: 'Approve this release note draft?',
                subtitle: 'Local browser preview only — nothing is published.',
                primary: 'Approve',
                secondary: 'Make shorter',
                resolvedPrimary: 'Approved in preview',
                resolvedSecondary: 'Trimmed each note to one sentence'
              }
            }
          ]
        }
      ]
    },
    checks: {
      bot: 'patch',
      nextLabels: ['Next: Cross-model review →', 'Next: Scoped approval →', 'Replay walkthrough'],
      steps: [
        {
          messages: [
            { type: 'user', text: 'Patch, watch PR #142 and inspect any failing check.' },
            {
              type: 'bot',
              bot: 'patch',
              time: 'Just now',
              text: 'Watching PR #142. The workspace polls CI without spending tokens and wakes me on the first failure.',
              steps: {
                summary: '1 step · 2s',
                cmd: 'watch-pr conrader/swarmhub#142',
                items: [{ label: 'Watching pull request', code: 'conrader/swarmhub#142' }]
              }
            }
          ]
        },
        {
          messages: [
            { type: 'handoff', text: 'CI failed — Patch prepared fix · Scout (Claude) reviewed policy' },
            {
              type: 'bot',
              bot: 'scout',
              time: '1m 12s',
              text: 'Audited Patch’s fix in `CSVReader.swift` on a separate model family (Claude). Command stays inside `/srv/shop` with zero external side effects.',
              reviewerBadge: 'Reviewed by Scout (Claude) · Safe local test command',
              steps: {
                summary: '2 steps · 14s',
                cmd: 'swift test --filter CSVReaderTests',
                items: [
                  { label: 'Reading CI log', code: 'macos-14 / swift-test' },
                  { label: 'Checking command policy', code: 'swift test --filter ImporterTests' }
                ]
              }
            }
          ]
        },
        {
          messages: [
            {
              type: 'bot',
              bot: 'patch',
              time: '1m 28s',
              text: 'Ready to run the importer test suite on `studio-server`.',
              action: {
                title: 'Permission request · Run command',
                subtitle: 'swift test --filter ImporterTests · /srv/shop',
                primary: 'Allow once',
                scoped: 'Always allow here',
                secondary: 'Decline',
                resolvedPrimary: 'Allowed once · 28 tests passed',
                resolvedScoped: 'Rule saved for /srv/shop · 28 tests passed',
                resolvedSecondary: 'Declined · changes left unstaged'
              }
            }
          ]
        }
      ]
    },
    brief: {
      bot: 'scout',
      nextLabels: ['Next: Gather server status →', 'Next: Read published Page →', 'Replay walkthrough'],
      steps: [
        {
          messages: [
            { type: 'system', text: 'Routine triggered · Weekdays 08:55 · Morning brief' },
            {
              type: 'bot',
              bot: 'scout',
              time: '08:55',
              text: 'Checking connected SSH servers (`web-1`, `studio-server`), overnight helper runs, and pending Inbox decisions.'
            }
          ]
        },
        {
          messages: [
            { type: 'handoff', text: 'Scout checked Jarvis helpers and Library sync state' },
            {
              type: 'bot',
              bot: 'jarvis',
              time: '08:56',
              text: 'Helper `rename` finished in 41s (`swift build` passed). 3 skill updates are ready to sync across Claude Code and Codex.'
            }
          ]
        },
        {
          messages: [
            {
              type: 'bot',
              bot: 'scout',
              time: '08:57',
              text: 'Published today’s brief to your workspace Library.',
              artifact: {
                title: 'Morning brief · Published Page',
                tag: 'Routine · 08:55',
                lines: [
                  'Ready: signed Universal Mac build (`v0.8.140`) verified.',
                  'Helpers: `rename` completed (41s); `tests` running (1m 12s).',
                  'Needs attention: 2 items waiting in `Inbox`.'
                ]
              }
            }
          ]
        }
      ]
    },
    team: {
      bot: 'jarvis',
      nextLabels: ['Next: Create Legal & propose Payments →', 'Next: Review proposal →', 'Replay walkthrough'],
      steps: [
        {
          messages: [
            { type: 'handoff', text: 'Patch asked main bot Jarvis for two new specialists: Legal and Payments' },
            {
              type: 'bot',
              bot: 'jarvis',
              time: '10:14',
              text: 'A separate read-only bot for contract review fits our routine policy, so I created `Legal` on `OpenCode · DeepSeek` with a $2.00 spend cap.'
            }
          ]
        },
        {
          messages: [
            { type: 'system', text: 'Jarvis created Legal (OpenCode · DeepSeek · $2.00 cap)' },
            {
              type: 'bot',
              bot: 'jarvis',
              time: '10:15',
              text: 'A bot that touches supplier payments is yours to decide first, so I queued `Payments` in your Inbox instead of creating it automatically.'
            }
          ]
        },
        {
          messages: [
            {
              type: 'bot',
              bot: 'jarvis',
              time: '10:15',
              text: 'Confirm below or from the Inbox whenever you are ready.',
              action: {
                title: 'Jarvis proposes a new bot: Payments',
                subtitle: 'Prepares supplier payments · Ask everything enabled',
                primary: 'Create',
                secondary: 'Not now',
                resolvedPrimary: 'Payments created with approval required',
                resolvedSecondary: 'Dismissed · Legal remains active'
              }
            }
          ]
        }
      ]
    }
  };

  function avatarSVG(bot) {
    const shapes = {
      squircle: `<rect x="4" y="4" width="32" height="32" rx="10" fill="${bot.color}"/>`,
      circle: `<circle cx="20" cy="20" r="16" fill="${bot.color}"/>`,
      blob: `<path d="M13 10c2.8-4 11.2-4 14 0 5.5 1.2 8.2 7.2 5.4 12.2 1.8 5.2-2.6 10.8-8.2 10.6-3.2 2.4-7.2 2.4-10.4 0-5.6.2-10-5.4-8.2-10.6C2.8 17.2 5.5 11.2 11 10Z" fill="${bot.color}"/>`,
      drop: `<path d="M20 4c6 7.4 13 13 13 20.4A13 13 0 0 1 7 24.4C7 17 14 11.4 20 4Z" fill="${bot.color}"/>`
    };
    return `<svg viewBox="0 0 40 40" aria-hidden="true">
      ${shapes[bot.shape] || shapes.circle}
      <g fill="${bot.eyeColor}">
        <rect x="14.5" y="15.5" width="3.4" height="8.2" rx="1.7" transform="rotate(-6 16 19)"/>
        <rect x="22" y="15.5" width="3.4" height="8.2" rx="1.7" transform="rotate(-6 23.5 19)"/>
      </g>
    </svg>`;
  }

  let viewMode = 'chat'; // 'chat' | 'inbox' | 'helper'
  let activeHelperKey = null;
  let currentScenarioKey = 'release';
  let currentStep = 0;
  let currentBotKey = 'patch';
  let inspectorTab = 'overview';
  let customMessages = [];
  let pendingScreenshot = false;
  const resolvedActions = {};
  const stoppedHelpers = {};

  function appendRichText(container, text) {
    const parts = String(text).split(/(`[^`]+`)/g);
    for (const part of parts) {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        const code = document.createElement('code');
        code.textContent = part.slice(1, -1);
        container.append(code);
      } else if (part) {
        container.append(document.createTextNode(part));
      }
    }
  }

  const feedEl = document.getElementById('mac-feed');
  const nextBtn = document.getElementById('demo-next');
  const progressEl = document.getElementById('demo-progress');
  const activeAvatarEl = document.getElementById('chat-active-avatar');
  const activeNameEl = document.getElementById('chat-active-name');
  const activeRoleEl = document.getElementById('chat-active-role');
  const ctxPillEl = document.getElementById('ctx-pill');
  const modelBtnEl = document.getElementById('model-switcher-btn');
  const modelLabelEl = document.getElementById('model-switcher-label');
  const composerWrapEl = document.getElementById('mac-composer-wrap');
  const composerInput = document.getElementById('mac-composer-input');
  const composerForm = document.getElementById('mac-composer-form');
  const screenshotBtn = document.getElementById('attach-screenshot-btn');
  const goalBtn = document.getElementById('goal-mode-btn');
  const inspectorBody = document.getElementById('inspector-body');
  const inboxBtn = document.getElementById('select-inbox');
  const inboxBadgeEl = document.getElementById('inbox-badge');

  function populateAvatars() {
    document.querySelectorAll('[data-bot-avatar]').forEach(el => {
      const bot = bots[el.dataset.botAvatar];
      if (bot) el.innerHTML = avatarSVG(bot);
    });
  }

  function updateInboxBadge() {
    if (!inboxBadgeEl) return;
    const remaining = inboxItems.filter(it => !resolvedActions[it.id]).length;
    inboxBadgeEl.textContent = String(remaining);
    inboxBadgeEl.classList.toggle('is-zero', remaining === 0);
  }

  function renderInspector() {
    if (!inspectorBody) return;
    const bot = bots[currentBotKey] || bots.patch;
    document.querySelectorAll('[data-inspector-tab]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.inspectorTab === inspectorTab));
    });
    if (inspectorTab === 'overview') {
      inspectorBody.innerHTML = `
        <div class="inspector-profile">
          <span class="bot-avatar lg">${avatarSVG(bot)}</span>
          <div><strong>${bot.name}${bot.star ? ' ★' : ''}</strong><span>${bot.role}</span></div>
        </div>
        <div class="inspector-block"><h4>Instructions</h4><p>${bot.about}</p></div>
        <div class="inspector-block">
          <h4>Context &amp; spend <span>${bot.ctxPct}% ctx</span></h4>
          <div class="ctx-meter-track"><div class="ctx-meter-fill" style="width:${bot.ctxPct}%"></div></div>
          <div class="ctx-meter-row"><span>${bot.spend}</span><span>CLI signed in</span></div>
        </div>
        <div class="inspector-block"><h4>Projects</h4><div class="inspector-tags">${bot.projects.map(p => `<span class="inspector-tag">${p}</span>`).join('')}</div></div>`;
    } else if (inspectorTab === 'approvals') {
      inspectorBody.innerHTML = `
        <div class="inspector-block" style="border-top:0;padding-top:0">
          <h4>Control level</h4>
          <div class="inspector-tags"><span class="inspector-tag">${bot.approvalLevel}</span><span class="inspector-tag">Reviewer: ${bot.reviewer}</span></div>
        </div>
        <div class="inspector-block">
          <h4>Scoped rules</h4>
          <div class="activity-list">${bot.rules.map(r => `<div class="activity-row"><strong>${r}</strong><span>Enforced by workspace</span></div>`).join('')}</div>
        </div>`;
    } else {
      inspectorBody.innerHTML = `
        <div class="inspector-block" style="border-top:0;padding-top:0">
          <h4>Routines &amp; triggers</h4>
          <div class="activity-list">${bot.routines.map(r => `<div class="activity-row"><strong>${r.title}</strong><span>${r.meta}</span></div>`).join('')}</div>
        </div>
        <div class="inspector-block">
          <h4>Shared skills</h4>
          <div class="inspector-tags">${bot.skills.map(s => `<span class="inspector-tag">${s}</span>`).join('')}</div>
        </div>`;
    }
  }

  function renderHeader() {
    const bot = bots[currentBotKey] || bots.patch;
    inboxBtn?.setAttribute('aria-pressed', String(viewMode === 'inbox'));
    document.querySelectorAll('[data-select-bot]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(viewMode === 'chat' && btn.dataset.selectBot === currentBotKey));
    });
    document.querySelectorAll('[data-select-helper]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(viewMode === 'helper' && btn.dataset.selectHelper === activeHelperKey));
    });

    if (viewMode === 'inbox') {
      if (activeAvatarEl) activeAvatarEl.innerHTML = `<svg viewBox="0 0 24 24" style="width:18px;height:18px;color:var(--app-accent)" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 13h4l2 3h6l2-3h4"/><path d="M5.4 5h13.2L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5l2.4-8Z"/></svg>`;
      if (activeNameEl) activeNameEl.textContent = 'Needs Attention';
      if (activeRoleEl) activeRoleEl.textContent = 'Pending approvals & proposals across all bots';
      if (ctxPillEl) ctxPillEl.textContent = '2 SSH hosts';
      if (modelBtnEl) modelBtnEl.hidden = true;
      if (composerWrapEl) composerWrapEl.hidden = true;
    } else if (viewMode === 'helper' && helpers[activeHelperKey]) {
      const h = helpers[activeHelperKey];
      const stopped = Boolean(stoppedHelpers[activeHelperKey]);
      if (activeAvatarEl) activeAvatarEl.innerHTML = avatarSVG(bots[h.parent]);
      if (activeNameEl) activeNameEl.textContent = `${h.name} · Helper of Jarvis`;
      if (activeRoleEl) activeRoleEl.textContent = stopped ? 'Stopped by you' : h.status;
      if (ctxPillEl) ctxPillEl.textContent = h.model;
      if (modelBtnEl) modelBtnEl.hidden = true;
      if (composerWrapEl) composerWrapEl.hidden = true;
    } else {
      if (activeAvatarEl) activeAvatarEl.innerHTML = avatarSVG(bot);
      if (activeNameEl) activeNameEl.innerHTML = `${bot.name}${bot.star ? ' ★' : ''} <span class="ready-dot" aria-hidden="true"></span>`;
      if (activeRoleEl) activeRoleEl.textContent = bot.role;
      if (ctxPillEl) ctxPillEl.textContent = `${bot.ctxPct}% ctx`;
      if (modelBtnEl) modelBtnEl.hidden = false;
      if (modelLabelEl) modelLabelEl.textContent = bot.models[bot.modelIndex];
      if (composerInput) composerInput.placeholder = `Message, paste screenshot, or steer ${bot.name}…`;
      if (composerWrapEl) composerWrapEl.hidden = false;
    }

    document.querySelectorAll('[data-task]').forEach(btn => {
      const active = (btn.dataset.task === 'inbox' && viewMode === 'inbox') ||
        (viewMode === 'chat' && btn.dataset.task === currentScenarioKey);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateInboxBadge();
    renderInspector();
  }

  function buildMessageNode(item) {
    if (item.type === 'user') {
      const wrap = document.createElement('div');
      wrap.className = 'msg-user-wrap';
      if (item.attachment) {
        const chip = document.createElement('div');
        chip.className = 'msg-attachment';
        chip.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-6 6-2-2-5 5"/></svg><span>${item.attachment}</span>`;
        wrap.append(chip);
      }
      const bubble = document.createElement('div');
      bubble.className = 'msg-user';
      bubble.textContent = item.text;
      wrap.append(bubble);
      return wrap;
    }
    if (item.type === 'handoff') {
      const note = document.createElement('div');
      note.className = 'handoff-note';
      note.textContent = item.text;
      return note;
    }
    if (item.type === 'system') {
      const note = document.createElement('div');
      note.className = 'system-note';
      note.textContent = item.text;
      return note;
    }

    const bot = bots[item.bot] || bots.patch;
    const row = document.createElement('article');
    row.className = 'msg-bot';
    const av = document.createElement('span');
    av.className = 'bot-avatar sm';
    av.innerHTML = avatarSVG(bot);

    const body = document.createElement('div');
    body.className = 'msg-bot-body';
    const head = document.createElement('div');
    head.className = 'msg-bot-head';
    const headL = document.createElement('div');
    headL.className = 'msg-bot-head-l';
    const name = document.createElement('strong');
    name.textContent = bot.name;
    const time = document.createElement('span');
    time.textContent = item.time || 'Now';
    headL.append(name, time);

    const hoverActs = document.createElement('div');
    hoverActs.className = 'msg-hover-actions';
    hoverActs.innerHTML = `<button type="button" class="msg-hover-btn" tabindex="-1">Copy</button><button type="button" class="msg-hover-btn" tabindex="-1">Reply</button>`;
    head.append(headL, hoverActs);

    const text = document.createElement('p');
    text.className = 'msg-bot-text';
    appendRichText(text, item.text);
    body.append(head, text);

    if (item.reviewerBadge) {
      const rb = document.createElement('div');
      rb.className = 'reviewer-pill';
      rb.textContent = '✓ ' + item.reviewerBadge;
      body.append(rb);
    }

    if (item.steps) {
      const details = document.createElement('details');
      details.className = 'steps-drawer';
      if (item.steps.open) details.open = true;
      const summary = document.createElement('summary');
      summary.innerHTML = `<span class="step-check">✓</span><span>${item.steps.summary}</span><span class="cmd-inline">${item.steps.cmd}</span>`;
      const list = document.createElement('div');
      list.className = 'steps-list';
      for (const st of item.steps.items) {
        const srow = document.createElement('div');
        srow.className = 'step-item';
        const label = document.createElement('span');
        label.textContent = st.label;
        const code = document.createElement('code');
        code.textContent = st.code;
        srow.append(label, code);
        list.append(srow);
      }
      details.append(summary, list);
      body.append(details);
    }

    if (item.artifact) {
      const card = document.createElement('div');
      card.className = 'artifact-card';
      const chead = document.createElement('div');
      chead.className = 'artifact-card-head';
      const ctitle = document.createElement('strong');
      ctitle.textContent = item.artifact.title;
      const ctag = document.createElement('span');
      ctag.textContent = item.artifact.tag;
      chead.append(ctitle, ctag);
      const ul = document.createElement('ul');
      for (const line of item.artifact.lines) {
        const li = document.createElement('li');
        appendRichText(li, line);
        ul.append(li);
      }
      card.append(chead, ul);
      body.append(card);
    }

    if (item.action) {
      const actionId = currentScenarioKey + ':' + item.action.title;
      const card = document.createElement('div');
      card.className = 'action-card';
      const info = document.createElement('div');
      info.className = 'action-card-info';
      const strong = document.createElement('strong');
      strong.textContent = item.action.title;
      const sub = document.createElement('span');
      sub.textContent = item.action.subtitle;
      info.append(strong, sub);

      const btns = document.createElement('div');
      btns.className = 'action-card-btns';
      const renderResolved = msg => {
        const res = document.createElement('span');
        res.className = 'action-resolved';
        res.textContent = '✓ ' + msg;
        btns.replaceChildren(res);
      };

      if (resolvedActions[actionId]) {
        renderResolved(resolvedActions[actionId]);
      } else {
        const btnSec = document.createElement('button');
        btnSec.type = 'button';
        btnSec.className = 'mini-btn';
        btnSec.textContent = item.action.secondary;
        btnSec.addEventListener('click', () => {
          resolvedActions[actionId] = item.action.resolvedSecondary;
          renderResolved(item.action.resolvedSecondary);
        });
        btns.append(btnSec);

        if (item.action.scoped) {
          const btnScoped = document.createElement('button');
          btnScoped.type = 'button';
          btnScoped.className = 'mini-btn';
          btnScoped.textContent = item.action.scoped;
          btnScoped.addEventListener('click', () => {
            resolvedActions[actionId] = item.action.resolvedScoped;
            renderResolved(item.action.resolvedScoped);
          });
          btns.append(btnScoped);
        }

        const btnPri = document.createElement('button');
        btnPri.type = 'button';
        btnPri.className = 'mini-btn accent';
        btnPri.textContent = item.action.primary;
        btnPri.addEventListener('click', () => {
          resolvedActions[actionId] = item.action.resolvedPrimary;
          renderResolved(item.action.resolvedPrimary);
        });
        btns.append(btnPri);
      }
      card.append(info, btns);
      body.append(card);
    }

    row.append(av, body);
    return row;
  }

  function renderInboxView() {
    feedEl.replaceChildren();
    const wrap = document.createElement('div');
    wrap.className = 'panel-view';
    for (const item of inboxItems) {
      const bot = bots[item.bot];
      const card = document.createElement('div');
      card.className = 'inbox-card';

      const top = document.createElement('div');
      top.className = 'inbox-card-top';
      const botEl = document.createElement('span');
      botEl.className = 'inbox-card-bot';
      botEl.innerHTML = `<span class="bot-avatar sm">${avatarSVG(bot)}</span><span>${bot.name}</span>`;
      const meta = document.createElement('span');
      meta.className = 'inbox-card-meta';
      meta.textContent = `${item.kind} · ${item.time}`;
      top.append(botEl, meta);

      const title = document.createElement('strong');
      title.style.fontSize = '0.84rem';
      appendRichText(title, item.title);

      const detail = document.createElement('p');
      appendRichText(detail, item.detail);

      const btns = document.createElement('div');
      btns.className = 'action-card-btns';
      const showDone = msg => {
        const res = document.createElement('span');
        res.className = 'action-resolved';
        res.textContent = '✓ ' + msg;
        btns.replaceChildren(res);
        updateInboxBadge();
      };

      if (resolvedActions[item.id]) {
        showDone(resolvedActions[item.id]);
      } else {
        const bSec = document.createElement('button');
        bSec.type = 'button';
        bSec.className = 'mini-btn';
        bSec.textContent = item.secondary;
        bSec.addEventListener('click', () => { resolvedActions[item.id] = item.resolvedSecondary; showDone(item.resolvedSecondary); });
        btns.append(bSec);

        if (item.scoped) {
          const bSc = document.createElement('button');
          bSc.type = 'button';
          bSc.className = 'mini-btn';
          bSc.textContent = item.scoped;
          bSc.addEventListener('click', () => { resolvedActions[item.id] = item.resolvedScoped; showDone(item.resolvedScoped); });
          btns.append(bSc);
        }

        const bPri = document.createElement('button');
        bPri.type = 'button';
        bPri.className = 'mini-btn accent';
        bPri.textContent = item.primary;
        bPri.addEventListener('click', () => { resolvedActions[item.id] = item.resolvedPrimary; showDone(item.resolvedPrimary); });
        btns.append(bPri);
      }

      card.append(top, title, detail, btns);
      wrap.append(card);
    }
    feedEl.append(wrap);
  }

  function renderHelperView() {
    const h = helpers[activeHelperKey];
    if (!h) return;
    const stopped = Boolean(stoppedHelpers[activeHelperKey]);
    feedEl.replaceChildren();
    const wrap = document.createElement('div');
    wrap.className = 'panel-view';

    const taskCard = document.createElement('div');
    taskCard.className = 'panel-card';
    taskCard.innerHTML = `<div class="panel-card-head"><strong>Task</strong><span>${stopped ? 'Stopped' : h.status}</span></div>`;
    const taskBody = document.createElement('div');
    taskBody.className = 'panel-card-body';
    appendRichText(taskBody, h.task);
    taskCard.append(taskBody);

    const stepsCard = document.createElement('div');
    stepsCard.className = 'panel-card';
    stepsCard.innerHTML = `<div class="panel-card-head"><strong>Steps (${h.steps.length})</strong><span>${h.model}</span></div>`;
    const sList = document.createElement('div');
    sList.className = 'steps-list';
    sList.style.borderTop = '0';
    for (const st of h.steps) {
      const srow = document.createElement('div');
      srow.className = 'step-item';
      srow.innerHTML = `<span style="color:var(--app-ok);font-weight:700">✓</span><span>${st.label}</span><code>${st.code}</code>`;
      sList.append(srow);
    }
    stepsCard.append(sList);

    const replyCard = document.createElement('div');
    replyCard.className = 'panel-card';
    replyCard.innerHTML = `<div class="panel-card-head"><strong>Latest reply</strong><span>Terminal output below</span></div>`;
    const rBody = document.createElement('div');
    rBody.className = 'panel-card-body';
    appendRichText(rBody, h.reply);
    const term = document.createElement('pre');
    term.className = 'terminal-pre';
    term.textContent = h.terminal;
    replyCard.append(rBody, term);

    const ctrl = document.createElement('div');
    ctrl.className = 'action-card-btns';
    if (h.running && !stopped) {
      const stopBtn = document.createElement('button');
      stopBtn.type = 'button';
      stopBtn.className = 'mini-btn';
      stopBtn.textContent = 'Stop helper';
      stopBtn.addEventListener('click', () => {
        stoppedHelpers[activeHelperKey] = true;
        renderHeader();
        renderHelperView();
      });
      ctrl.append(stopBtn);
    }
    const steerBtn = document.createElement('button');
    steerBtn.type = 'button';
    steerBtn.className = 'mini-btn accent';
    steerBtn.textContent = 'Steer via Jarvis →';
    steerBtn.addEventListener('click', () => {
      viewMode = 'chat';
      currentBotKey = 'jarvis';
      currentScenarioKey = 'team';
      currentStep = 0;
      customMessages = [{
        type: 'system',
        text: `Opened Jarvis to steer helper “${h.name}”`
      }];
      renderHeader();
      renderFeed();
      composerInput?.focus();
    });
    ctrl.append(steerBtn);

    wrap.append(taskCard, stepsCard, replyCard, ctrl);
    feedEl.append(wrap);
  }

  function renderFeed() {
    if (!feedEl) return;
    if (viewMode === 'inbox') { renderInboxView(); return; }
    if (viewMode === 'helper') { renderHelperView(); return; }

    const scenario = scenarios[currentScenarioKey];
    if (!scenario) return;
    feedEl.replaceChildren();
    for (let i = 0; i <= currentStep; i++) {
      for (const msg of scenario.steps[i].messages) feedEl.append(buildMessageNode(msg));
    }
    for (const msg of customMessages) feedEl.append(buildMessageNode(msg));
    if (progressEl) progressEl.textContent = `Step ${currentStep + 1} of ${scenario.steps.length}`;
    if (nextBtn) nextBtn.textContent = scenario.nextLabels[currentStep] || 'Next';
    feedEl.scrollTop = feedEl.scrollHeight;
  }

  function selectScenario(key) {
    if (key === 'inbox') {
      viewMode = 'inbox';
      renderHeader();
      renderFeed();
      return;
    }
    if (!scenarios[key]) return;
    viewMode = 'chat';
    activeHelperKey = null;
    currentScenarioKey = key;
    currentStep = 0;
    customMessages = [];
    currentBotKey = scenarios[key].bot;
    renderHeader();
    renderFeed();
  }

  document.querySelectorAll('[data-task]').forEach(btn => {
    btn.addEventListener('click', () => selectScenario(btn.dataset.task));
  });

  inboxBtn?.addEventListener('click', () => {
    viewMode = 'inbox';
    activeHelperKey = null;
    renderHeader();
    renderFeed();
  });

  document.querySelectorAll('[data-select-bot]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.selectBot;
      if (!bots[key]) return;
      viewMode = 'chat';
      activeHelperKey = null;
      currentBotKey = key;
      const match = Object.entries(scenarios).find(([, s]) => s.bot === key);
      if (match && match[0] !== currentScenarioKey) {
        currentScenarioKey = match[0];
        currentStep = 0;
        customMessages = [];
      } else if (key === 'legal') {
        customMessages = [{
          type: 'bot',
          bot: 'legal',
          time: 'Ready',
          text: 'Running on `OpenCode · DeepSeek` ($0.06 / $2.00 cap). Paste a contract or screenshot and I’ll flag clauses needing attention.'
        }];
      }
      renderHeader();
      renderFeed();
    });
  });

  document.querySelectorAll('[data-select-helper]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.selectHelper;
      if (!helpers[key]) return;
      viewMode = 'helper';
      activeHelperKey = key;
      currentBotKey = helpers[key].parent;
      renderHeader();
      renderFeed();
    });
  });

  nextBtn?.addEventListener('click', () => {
    const total = scenarios[currentScenarioKey].steps.length;
    currentStep = (currentStep + 1) % total;
    if (currentStep === 0) {
      customMessages = [];
      for (const k of Object.keys(resolvedActions)) {
        if (k.startsWith(currentScenarioKey + ':')) delete resolvedActions[k];
      }
    }
    renderFeed();
  });

  modelBtnEl?.addEventListener('click', () => {
    if (viewMode !== 'chat') return;
    const bot = bots[currentBotKey];
    bot.modelIndex = (bot.modelIndex + 1) % bot.models.length;
    customMessages.push({
      type: 'system',
      text: `Switched ${bot.name} to ${bot.models[bot.modelIndex]} — conversation & context kept`
    });
    renderHeader();
    renderFeed();
  });

  const themeButtons = document.querySelectorAll('[data-workspace-theme]');
  function setWorkspaceTheme(theme) {
    shell.dataset.theme = theme;
    themeButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.workspaceTheme === theme));
    });
  }
  setWorkspaceTheme(window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => setWorkspaceTheme(btn.dataset.workspaceTheme));
  });

  document.querySelectorAll('[data-inspector-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      inspectorTab = btn.dataset.inspectorTab;
      renderInspector();
    });
  });

  const inspectorToggle = document.getElementById('toggle-inspector');
  const macBody = document.getElementById('mac-body');
  inspectorToggle?.addEventListener('click', () => {
    const hidden = macBody.classList.toggle('inspector-hidden');
    inspectorToggle.setAttribute('aria-pressed', String(!hidden));
  });

  screenshotBtn?.addEventListener('click', () => {
    pendingScreenshot = !pendingScreenshot;
    screenshotBtn.classList.toggle('is-armed', pendingScreenshot);
    screenshotBtn.textContent = pendingScreenshot ? '✓ ui-bug.png attached' : '+ Screenshot';
    if (pendingScreenshot && composerInput && !composerInput.value.trim()) {
      composerInput.value = 'Fix the contrast on this dialog button';
      composerInput.focus();
    }
  });

  goalBtn?.addEventListener('click', () => {
    if (!composerInput) return;
    if (!composerInput.value.startsWith('/goal ')) {
      composerInput.value = '/goal ' + composerInput.value;
    }
    composerInput.focus();
  });

  composerForm?.addEventListener('submit', event => {
    event.preventDefault();
    const text = composerInput?.value.trim();
    if (!text) return;
    const bot = bots[currentBotKey] || bots.patch;
    const hadShot = pendingScreenshot;
    customMessages.push({ type: 'user', text, attachment: hadShot ? 'ui-bug.png · 1440×900 · vision input' : null });
    const isGoal = text.startsWith('/goal');
    customMessages.push({
      type: 'bot',
      bot: currentBotKey,
      time: 'Just now',
      text: hadShot
        ? `Inspected \`ui-bug.png\` via ${bot.models[bot.modelIndex]}: contrast on the secondary button is below 4.5:1. Updating the hairline border and text token now.`
        : isGoal
          ? `Goal saved: “${text.replace(/^\/goal\s*/, '')}”. Keeping within ${bot.spend} guardrail until you stop it.`
          : `Received mid-turn — folded “${text}” into the current run without restarting.`
    });
    bot.ctxPct = Math.min(92, bot.ctxPct + 4);
    pendingScreenshot = false;
    if (screenshotBtn) {
      screenshotBtn.classList.remove('is-armed');
      screenshotBtn.textContent = '+ Screenshot';
    }
    composerInput.value = '';
    renderHeader();
    renderFeed();
  });

  populateAvatars();
  selectScenario('release');
})();
