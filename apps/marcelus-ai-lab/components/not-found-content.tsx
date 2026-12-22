'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { type Locale, localeFromPath, localizedPath, t } from '@/data/i18n';
export function NotFoundContent() {
  const [locale, setLocale] = useState<Locale>('en');
  useEffect(() => {
    const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const path = window.location.pathname.slice(prefix.length);
    const next = localeFromPath(path);
    setLocale(next); document.documentElement.lang = next;
    document.documentElement.dataset.theme = 'light';
  }, []);
  return <main className="page-container"><div className="page-heading"><p className="eyebrow">404</p><h1>{t(locale, 'This page is not in the lab')}</h1><Link prefetch={false} className="button button-primary" href={localizedPath('/', locale)}>{t(locale, 'Back to overview')}</Link><div className="document-links"><Link prefetch={false} href="/">English</Link><Link prefetch={false} href="/it/">Italiano</Link><Link prefetch={false} href="/es/">Español</Link></div></div></main>;
}
