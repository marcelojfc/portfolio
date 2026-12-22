'use client';

// The only interactive part of the header: menu toggle, current-page marker and language switch.
// Labels and links are rendered on the server, so no translation tables or site data ship here.
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { type Locale, localizedPath, unlocalizedPath } from '@/data/locale-path';

type Labels = { nav: string; language: string; open: string; close: string };
export function NavShell({ locale, labels, children }: { locale: Locale; labels: Labels; children: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  useEffect(() => { document.documentElement.dataset.theme = 'light'; }, []);
  useEffect(() => {
    const clean = unlocalizedPath(path);
    nav.current?.querySelectorAll<HTMLAnchorElement>('a[data-match]').forEach(link => {
      const href = link.dataset.match!;
      const current = href === '/' ? clean === '/' : clean.startsWith(href.replace(/\/$/, ''));
      if (current) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
  }, [path]);
  return <>
    <nav ref={nav} id="main-navigation" aria-label={labels.nav} className={`main-nav ${open ? 'is-open' : ''}`} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>{children}</nav>
    <div className="header-tools">
      <label className="language-control"><span className="sr-only">{labels.language}</span><select aria-label={labels.language} value={locale} onChange={event => {
        const selected = event.target.value as Locale;
        const target = localizedPath(path, selected);
        // Root-layout changes deliberately reload, preserving the route and hash.
        window.location.assign(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${target}${window.location.hash}`);
      }}><option value="en" lang="en">EN</option><option value="it" lang="it">IT</option><option value="es" lang="es">ES</option></select></label>
      <button ref={menuButton} className="icon-button menu-button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? labels.close : labels.open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
    </div>
  </>;
}
