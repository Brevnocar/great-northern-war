import { useEffect } from 'react';

export function usePageTitle(title?: string) {
  useEffect(() => {
    const base = 'Северная война · 1700–1721';
    document.title = title ? `${title} · ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [title]);
}
