import { PropsWithChildren } from 'react';

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <section className={`rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-card backdrop-blur ${className}`}>{children}</section>;
}
