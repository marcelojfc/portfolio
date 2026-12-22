import Link from 'next/link';
import { assetUrl, profile } from '@/data/portfolio';
import { type Locale, localizedPath, t } from '@/data/i18n';
import { presentation } from '@/data/presentation';
import { NavShell } from './nav-shell';

const links = [['/', 'home'], ['/projects/', 'projects'], ['/services/', 'services'], ['/about/', 'about'], ['/resources/', 'resources']] as const;

// Server-rendered header. Only NavShell (menu state, language switch) runs in the browser.
export function Navigation({ locale }: { locale: Locale }) {
  const c = presentation[locale];
  const labels = { nav: t(locale, 'Main navigation'), language: t(locale, 'Language'), open: t(locale, 'Open navigation'), close: t(locale, 'Close navigation') };
  return <header className="site-header">
    <div className="header-inner">
      <Link href={localizedPath('/', locale)} className="brand" aria-label="Portfolio — Marcelo Fernandez"><img className="brand-symbol" src={assetUrl('/media/manzo-mark.svg')} alt="" aria-hidden="true" width={35} height={34} /><span>PORTFOLIO <span className="brand-detail">{profile.name}</span></span></Link>
      <NavShell locale={locale} labels={labels}>
        {links.map(([href, label]) => <Link key={href} href={localizedPath(href, locale)} data-match={href}>{c.nav[label]}</Link>)}
        <Link className="nav-link-hub" href={localizedPath('/links/', locale)} data-match="/links/">Link Hub</Link>
        <Link className="nav-enquiry" href={localizedPath('/contact/',locale)} data-match="/contact/">{c.nav.contact}</Link>
      </NavShell>
    </div>
    <div className="marcelus-contact-strip"><a href={`mailto:${profile.email}`} aria-label={`${locale === 'es' ? 'Contacto y servicios' : locale === 'it' ? 'Contatti e servizi' : 'Contact & services'}: ${profile.email}`}><span>{locale === 'es' ? 'Contacto y servicios' : locale === 'it' ? 'Contatti e servizi' : 'Contact & services'}</span><strong>{profile.email}</strong></a></div>
  </header>;
}
