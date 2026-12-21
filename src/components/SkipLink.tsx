import React from 'react';

export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main-content"
      className="fixed start-4 top-4 z-[100] -translate-y-24 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-[var(--bg)] shadow-lg transition-transform duration-150 focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2"
    >
      {label}
    </a>
  );
}
