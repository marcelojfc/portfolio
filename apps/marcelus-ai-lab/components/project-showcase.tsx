import Link from 'next/link';
import { GraduationCap, Sparkles, Newspaper, MapPinned, Music2 } from 'lucide-react';
import { type Locale, localizedPath } from '@/data/i18n';
import { showcaseCopy, showcaseProjects, type ShowcaseProject } from '@/data/showcase';
import { showcaseTechnology } from '@/data/showcase-technology';
import { Breadcrumbs } from './breadcrumbs';
import s from './project-showcase.module.css';

const icons = { 'risto-lab': GraduationCap, 'manzo-ai': Sparkles, 's-comodo': Newspaper, torremolinos: MapPinned, 'lune-x': Music2 };
export function ProjectStatus({ project, locale }: { project: ShowcaseProject; locale: Locale }) {
  const c = showcaseCopy[locale];
  return <span className={`${s.status} ${project.workInProgress ? s.wip : ''}`}>{project.workInProgress ? c.wip : c.online}</span>;
}

export function ShowcaseGrid({ locale, external = false, supporting = false }: { locale: Locale; external?: boolean; supporting?: boolean }) {
  const c = showcaseCopy[locale];
  const selection = supporting ? showcaseProjects.slice(1) : showcaseProjects;
  return <div className={s.grid} data-showcase-list>
    {selection.map(project => {
      const story = project.story[locale]; const Icon = icons[project.id];
      const content = <><div className={s.cardTop}><span className={s.icon}><Icon size={25} strokeWidth={1.6} aria-hidden="true" /></span><ProjectStatus project={project} locale={locale}/></div><p className={s.category}>{story.category}</p><h3>{project.name}</h3><p className={s.cardHeadline}>{story.headline}</p><p className={s.summary}>{story.summary}</p><span className={s.cardAction}>{external ? project.workInProgress ? c.preview : c.visit : c.story}</span></>;
      const props = { className: `${s.card} ${!supporting && project.id === 'risto-lab' ? s.firstCard : ''}`, 'data-accent': project.accent, 'data-showcase-project': project.id };
      return external ? <a {...props} href={project.url} key={project.id} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} · ${project.workInProgress ? c.wip : story.category}`}>{content}</a> : <Link {...props} href={localizedPath(`/projects/${project.id}/`, locale)} key={project.id}>{content}</Link>;
    })}
  </div>;
}

export function FeaturedRisto({ locale }: { locale: Locale }) {
  const project = showcaseProjects[0]; const story = project.story[locale]; const c = showcaseCopy[locale];
  const steps = {
    it: [['Prepara', 'Scegli una lezione e i materiali.'], ['Porta in aula', 'Organizza la spiegazione e le attività.'], ['Metti in pratica', 'Collega i contenuti al lavoro quotidiano.']],
    en: [['Prepare', 'Choose a lesson and its materials.'], ['Teach', 'Organize explanations and activities.'], ['Practise', 'Connect the content to everyday work.']],
    es: [['Prepara', 'Elige una clase y sus materiales.'], ['Lleva al aula', 'Organiza la explicación y las actividades.'], ['Practica', 'Conecta los contenidos con el trabajo diario.']],
  }[locale];
  return <section className={s.featured} data-showcase-project="risto-lab" aria-labelledby="featured-risto">
    <div><p className={s.kicker}>{c.featured}</p><div className={s.featuredTitle}><h1 id="featured-risto">RISTO-LAB</h1><ProjectStatus project={project} locale={locale}/></div><p className={s.statement}>{story.headline}</p><p className={s.featuredIntro}>{story.summary}</p><div className={s.actions}><Link className={s.primary} href={localizedPath('/projects/risto-lab/', locale)}>{c.story}</Link><a className={s.secondary} href={project.url} target="_blank" rel="noopener noreferrer">{c.visit}</a></div></div>
    <aside className={s.learningBoard} aria-label={story.category}><span className={s.boardIcon}><GraduationCap size={38} strokeWidth={1.5} aria-hidden="true"/></span><p className={s.boardTitle}>{story.category}</p><div className={s.steps}>{steps.map(([title,text])=><div key={title}><span className={s.stepMark} aria-hidden="true"/><div><h2>{title}</h2><p>{text}</p></div></div>)}</div></aside>
  </section>;
}

export function ShowcaseDetail({ project, locale }: { project: ShowcaseProject; locale: Locale }) {
  const c = showcaseCopy[locale]; const story = project.story[locale]; const technology = showcaseTechnology[project.id];
  const next = showcaseProjects[(showcaseProjects.indexOf(project) + 1) % showcaseProjects.length];
  const technicalHeading = { it: 'Come è fatto', en: 'How it is built', es: 'Cómo está construido' }[locale];
  return <article className={s.detail} data-project-story={project.id} data-accent={project.accent}>
    <Breadcrumbs locale={locale} items={[{ name: c.back, path: '/projects/' }, { name: project.name, path: `/projects/${project.id}/` }]}/>
    <header className={s.detailHero}><p className={s.kicker}>{story.category}</p><div className={s.detailTitle}><h1>{project.name}</h1><ProjectStatus project={project} locale={locale}/></div><p className={s.statement}>{story.headline}</p><p className={s.featuredIntro}>{story.summary}</p><a className={s.primary} href={project.url} target="_blank" rel="noopener noreferrer">{project.workInProgress ? c.preview : c.visit}</a></header>
    <div className={s.storyLayout}><div className={s.narrative}><section><h2>{c.origin}</h2><p>{story.origin}</p></section><section><h2>{c.contribution}</h2><p>{story.contribution}</p></section><section><h2>{c.examples}</h2><ul>{story.examples.map(example=><li key={example}>{example}</li>)}</ul></section><section className={s.technical}><h2>{technicalHeading}</h2><p>{technology.description[locale]}</p><ul className={s.stack} aria-label={technicalHeading}>{technology.stack.map(item=><li key={item}>{item}</li>)}</ul></section></div><aside className={s.projectNote}><h2>{c.audience}</h2><p>{story.audience}</p><h2>{c.today}</h2><p>{story.today}</p><ProjectStatus project={project} locale={locale}/></aside></div>
    <nav className={s.nextProject} aria-label={c.next}><Link className={s.secondary} href={localizedPath('/projects/',locale)}>{c.back}</Link><div><p>{c.next}</p><Link href={localizedPath(`/projects/${next.id}/`,locale)}>{next.name}</Link></div></nav>
  </article>;
}
