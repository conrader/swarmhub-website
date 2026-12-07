export type WorkspaceTabId =
  | 'browser-box'
  | 'inbox'
  | 'helpers'
  | 'todos-brain'
  | 'team-comms';

export interface WorkspaceShowcaseProps {
  className?: string;
  initialTab?: WorkspaceTabId;
}

export function WorkspaceShowcase({
  className = '',
}: WorkspaceShowcaseProps) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 text-sm text-muted ${className}`}
    >
      Interactive SwarmHub Workspace Showcase
    </div>
  );
}
