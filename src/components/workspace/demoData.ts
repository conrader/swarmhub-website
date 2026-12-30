import { type BotActivity } from './ActivityRing';
import { type BotLook } from './BotMark';

/** Every name, host and address here is made up for the demo. */
export type CastId = 'jarvis' | 'patch' | 'scout' | 'legal';

export interface CastMember {
  name: string;
  role: string;
  look: BotLook;
}

export const CAST: Record<CastId, CastMember> = {
  jarvis: { name: 'Jarvis', role: 'Main bot', look: { shape: 'blob', colour: 'violet' } },
  patch: { name: 'Patch', role: 'Code', look: { shape: 'hexagon', colour: 'orange' } },
  scout: { name: 'Scout', role: 'Research', look: { shape: 'drop', colour: 'cyan' } },
  legal: { name: 'Legal', role: 'Contracts', look: { shape: 'square', colour: 'blue' } },
};

export interface HelperRow {
  id: string;
  name: string;
  activity: BotActivity;
  /** What the row says about its state, such as "Working". */
  state: string;
  model: string;
  /** Seconds on the clock when the demo opens. */
  elapsed: number;
  terminal: string[];
}

export interface ScriptRow {
  id: string;
  label: string;
  elapsed: number;
}

export const JARVIS_HELPERS: HelperRow[] = [
  {
    id: 'tests',
    name: 'tests',
    activity: 'working',
    state: 'Working',
    model: 'Opus',
    elapsed: 72,
    terminal: ['$ npm test -- signup', '✓ creates an account (84 ms)', '✓ rejects a used address (31 ms)', '… 12 of 18 done'],
  },
  {
    id: 'rename',
    name: 'rename',
    activity: 'answered',
    state: 'Answered',
    model: 'Gemini',
    elapsed: 41,
    terminal: ['$ git diff --stat', '6 files changed, 38 insertions(+), 38 deletions(-)', 'Renamed createUser to createAccount.'],
  },
  {
    id: 'design',
    name: 'design',
    activity: 'working',
    state: 'Working',
    model: 'Gemini',
    elapsed: 185,
    terminal: ['$ open signup.html', 'Checking contrast in both themes', 'Checking the form at 360 px'],
  },
];

export const JARVIS_SCRIPTS: ScriptRow[] = [
  { id: 'backfill', label: 'Running a python3 script on web-1', elapsed: 733 },
];

export const SIGNUP_STEPS = [
  'Read the signup code',
  'Rename the old API',
  'Run the tests on web-1',
  'Get a review from a second AI',
  'Open the pull request',
];
