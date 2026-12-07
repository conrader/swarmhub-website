import type { ReactNode } from 'react';
import { useReleases } from '@/lib/releases';
import { trackDownload } from '@/lib/stats';
import { Magnet, StarBorder } from '@/components/reactbits';

export interface DownloadButtonProps {
  variant?: 'primary' | 'secondary' | 'compact';
  label?: string;
  showIcon?: boolean;
  withStarBorder?: boolean;
  withMagnet?: boolean;
  className?: string;
  children?: ReactNode;
}

export function AppleIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.6 1.2c.1 1.4-.4 2.8-1.3 3.7-.9 1-2.2 1.7-3.6 1.6-.2-1.4.5-2.9 1.4-3.8.9-1 2.3-1.7 3.5-1.5Zm3.8 16.5c-.5 1.2-.7 1.7-1.4 2.7-.9 1.3-2.2 2.9-3.8 2.9-1.4 0-1.8-.9-3.7-.9-1.8 0-2.2.9-3.7.9-1.5 0-2.8-1.5-3.7-2.8C1.6 16.8.9 11.8 2.5 9.2c1.1-1.9 2.9-3 4.7-3 1.5 0 2.5.9 3.7.9 1.1 0 2.9-1 4.8-1 1.6 0 3.4.9 4.5 2.3-4 2.1-3.4 7.7.2 9.3Z" />
    </svg>
  );
}

/**
 * Dynamic Mac download CTA wired to useReleases() and cookieless trackDownload().
 */
export function DownloadButton({
  variant = 'primary',
  label = 'Download for Mac',
  showIcon = true,
  withStarBorder,
  withMagnet,
  className = '',
  children,
}: DownloadButtonProps) {
  const { downloadUrl, version } = useReleases();
  const useBorder = withStarBorder ?? variant === 'primary';
  const useMagnet = withMagnet ?? variant === 'primary';

  const variantClasses =
    variant === 'primary'
      ? 'bg-accent text-accent-ink hover:bg-accent-hover px-5 py-2.5 text-sm font-semibold rounded-[11px]'
      : variant === 'compact'
        ? 'bg-accent text-accent-ink hover:bg-accent-hover px-3.5 py-1.5 text-xs font-semibold rounded-lg'
        : 'border border-line-strong bg-card text-ink hover:bg-card-hover px-4 py-2.5 text-sm font-medium rounded-xl';

  const link = (
    <a
      href={downloadUrl}
      data-download=""
      onClick={() => trackDownload(version)}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 ${variantClasses} ${className}`}
    >
      {showIcon && (
        <AppleIcon className={variant === 'compact' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      )}
      <span data-download-label="">{children ?? label}</span>
    </a>
  );

  const bordered = useBorder ? (
    <StarBorder roundedClassName="rounded-xl">{link}</StarBorder>
  ) : (
    link
  );

  return useMagnet ? <Magnet maxPull={6}>{bordered}</Magnet> : bordered;
}
