import Link from 'next/link';
import { type Locale, localizedPath } from '@/data/i18n';
import { presentation } from '@/data/presentation';
import { showcaseCopy } from '@/data/showcase';
import { FeaturedRisto, ShowcaseGrid } from './project-showcase';
import s from './project-showcase.module.css';
export function HomeV2({ locale = 'en' }: { locale?: Locale }) {
 const c=showcaseCopy[locale]; const profile=presentation[locale];
 return <div><header className={s.introduction}><p className={s.kicker}>Marcelo Fernandez · {profile.portfolio}</p><h1>{c.homeIntro}</h1><div className={s.introActions}><a className={s.primary} href="#projects-v2">{profile.nav.projects}</a><Link prefetch={false} className={s.secondary} href={localizedPath('/contact/',locale)}>{profile.nav.contact}</Link></div></header><FeaturedRisto locale={locale}/><section className={s.section} id="projects-v2" aria-labelledby="home-projects"><div className={s.heading}><p className={s.kicker}>{c.label}</p><h2 id="home-projects">{c.more}</h2><p>{c.intro}</p></div><ShowcaseGrid locale={locale} supporting/></section><section className={s.about} aria-labelledby="home-about"><div><p className={s.kicker}>{profile.aboutEyebrow}</p><h2 id="home-about">Marcelo Fernandez</h2><p>{profile.aboutText}</p></div><div className={s.aboutActions}><Link prefetch={false} className={s.secondary} href={localizedPath('/about/',locale)}>{profile.aboutLink}</Link><Link prefetch={false} className={s.primary} href={localizedPath('/contact/',locale)}>{profile.nav.contact}</Link></div></section></div>;
}
