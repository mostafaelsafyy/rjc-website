/** Points right for pages on this site, and up and out for pages on another one. */
export function ArrowIcon({ out = false, className }: { out?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={out ? 'M4 2h10v10M14 2 2 14' : 'M1 8h13M8.5 2 14.5 8l-6 6'} />
    </svg>
  );
}
