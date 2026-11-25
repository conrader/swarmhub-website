// Scripted examples run entirely in the browser.
const scenarios = {
  release: {
    title: 'Draft release notes',
    brief: 'Patch, turn the three changes in this build into release notes.',
    plan: 'I’ll ask Scout to check what changed, then draft a note for each update.',
    handoff: 'I checked the changes for Patch. The build adds chat goals, lets you steer a running Codex reply, and keeps routines with bots when they move servers.',
    artifact: 'Release notes draft',
    result: ['Set a goal in chat and check its progress across replies.', 'Send guidance to Codex while it works.', 'Move a bot and its routines to another server.'],
    next: ['Hand off to Scout', 'Read Patch’s draft']
  },
  checks: {
    title: 'Review a failed check',
    brief: 'Patch, watch the public pull request and tell me what needs attention.',
    plan: 'I’ll watch the checks. If one fails, Scout can trace it and I’ll summarize what to do next.',
    handoff: 'The workspace spotted a failed test and woke me. I traced it to the empty-title case and sent the failing assertion to Patch.',
    artifact: 'CI review',
    result: ['The empty-title test failed.', 'The parser accepted a blank title.', 'Suggested next step: reject the empty value and rerun the check.'],
    next: ['See Scout’s findings', 'Read the review']
  },
  brief: {
    title: 'Prepare a daily brief',
    brief: 'Patch, pull together the open questions before the morning project check-in.',
    plan: 'Scout will collect the project updates. I’ll pull out what’s ready, what’s open, and what needs a decision.',
    handoff: 'I reviewed the sample project notes for Patch. The Mac build is ready, the guide needs a screenshot, and the release date still needs a decision.',
    artifact: 'Morning brief',
    result: ['Ready: Mac build for review.', 'Open: add the setup screenshot to the guide.', 'Decision: pick a release date after review.'],
    next: ['Collect the updates', 'Open the brief']
  }
};
const feed = document.getElementById('demo-feed');
const nextButton = document.getElementById('demo-next');
const taskButtons = document.querySelectorAll('[data-task]');
let selected = 'release';
let step = 0;

function message(author, text) {
  const row = document.createElement('article');
  row.className = 'message';
  const avatar = document.createElement('span');
  avatar.className = 'avatar ' + author.toLowerCase();
  avatar.setAttribute('aria-hidden', 'true');
  if (author === 'You') avatar.textContent = 'Y';
  const content = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = author;
  const body = document.createElement('p');
  body.textContent = text;
  content.append(name, body);
  row.append(avatar, content);
  feed.append(row);
  return content;
}
function showStep() {
  const task = scenarios[selected];
  if (step === 0) {
    feed.replaceChildren();
    message('You', task.brief);
    message('Patch', task.plan);
  } else if (step === 1) {
    message('Scout', task.handoff);
  } else {
    const content = message('Patch', 'Here’s the result for your review.');
    const output = document.createElement('div');
    output.className = 'sample-output';
    const title = document.createElement('strong');
    title.textContent = task.artifact;
    const list = document.createElement('ul');
    for (const line of task.result) {
      const item = document.createElement('li');
      item.textContent = line;
      list.append(item);
    }
    output.append(title, list);
    content.append(output);
  }
  document.getElementById('demo-progress').textContent = 'Step ' + (step + 1) + ' of 3';
  nextButton.textContent = step === 2 ? 'Replay task ↺' : task.next[step] + ' →';
}
for (const button of taskButtons) {
  button.addEventListener('click', () => {
    selected = button.dataset.task;
    step = 0;
    for (const item of taskButtons) item.setAttribute('aria-pressed', String(item === button));
    document.getElementById('demo-title').textContent = scenarios[selected].title;
    showStep();
  });
}
nextButton.addEventListener('click', () => {
  step = (step + 1) % 3;
  showStep();
});
showStep();
document.querySelector('.task-options').hidden = false;
document.getElementById('demo-controls').hidden = false;
