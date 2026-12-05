import { type LocalizedProps } from '@/data/i18n';
import { pageMetadata } from '@/data/site-metadata';
import { showcaseCopy } from '@/data/showcase';
import { ShowcaseGrid } from '@/components/project-showcase';
import s from '@/components/project-showcase.module.css';
export const metadata=pageMetadata('/projects/','en','Projects — Marcelo Fernandez',showcaseCopy.en.homeDescription);
export default async function ProjectsPage({params}:LocalizedProps){const {locale='en'}=await params;const c=showcaseCopy[locale];return <div className={s.hub}><header className={s.heading}><p className={s.kicker}>{c.label}</p><h1>{c.heading}</h1><p>{c.intro}</p></header><section aria-label={c.label}><h2 className="sr-only">{c.label}</h2><ShowcaseGrid locale={locale}/></section></div>;}
