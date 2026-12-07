export interface ScreenInspectorProps {
  className?: string;
}

export function ScreenInspector({ className = '' }: ScreenInspectorProps) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 text-sm text-muted ${className}`}
    >
      SwarmHub Native Mac &amp; iPhone Screen Inspector
    </div>
  );
}
