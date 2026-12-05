import { GitBranch, Sparkles, BriefcaseBusiness } from 'lucide-react';
import { type Locale } from '@/data/i18n';
import { showcaseCopy } from '@/data/showcase';
import { ShowcaseGrid } from './project-showcase';
import s from './project-showcase.module.css';
const profiles = [
 {name:'GitHub',url:'https://github.com/marcelojfc',icon:GitBranch},
 {name:'Agensi',url:'https://www.agensi.io/creators/marcelo-javier-fernandez-caballero',icon:Sparkles},
 {name:'LinkedIn',url:'https://www.linkedin.com/in/marcelo-fernandez-cab/',icon:BriefcaseBusiness},
];
export function LinkHub({locale}:{locale:Locale}) {
 const c=showcaseCopy[locale];
 return <div className={s.hub}><header className={s.heading}><p className={s.kicker}>Marcelo Fernandez · Link Hub</p><h1>{c.hubTitle}</h1><p>{c.hubIntro}</p></header><section id="ecosystem-projects" aria-label={c.label}><h2 className="sr-only">{c.label}</h2><ShowcaseGrid locale={locale} external/></section><section className={s.profiles} aria-labelledby="professional-profiles"><div className={s.heading}><h2 id="professional-profiles">{c.profiles}</h2><p>{c.profileIntro}</p></div><div className={s.profileGrid}>{profiles.map(item=>{const Icon=item.icon;return <a key={item.name} className={s.profile} href={item.url} target="_blank" rel="noopener noreferrer"><Icon size={24} aria-hidden="true"/><strong>{item.name}</strong></a>;})}</div></section></div>;
}
