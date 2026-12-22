// Route list and metadata for the Italian and Spanish pages. Data-only imports, so the
// dedicated demo routes (lab, library, case and project details) can share it without
// pulling every interactive component into the main shared route.
import { showcaseProjects, showcaseCopy } from '@/data/showcase';
import { caseStudies, projects, profile } from '@/data/portfolio';
import { type Locale, t } from '@/data/i18n';
import { pageMetadata } from '@/data/site-metadata';
import { presentation } from '@/data/presentation';
import type { LegalKind } from '@/components/legal-pages';

export const routes = [...new Set([...showcaseProjects.map(project=>`projects/${project.id}`),'', 'links', 'services', 'contact', 'projects', 'projects/s-comodo', 'projects/villa-pitosfori', 'resources', ...projects.map(item => `projects/${item.id}`), 'lab', 'library', 'cases', ...caseStudies.map(item => `cases/${item.id}`), 'about', 'recruiter', 'legal', 'legal/privacy', 'legal/cookies'])];

export function localizedMetadata(locale: string, segments: string[] = []) {
  if (locale !== 'it' && locale !== 'es') return {};
  const route = segments.join('/');
  const selected=showcaseProjects.find(project=>route===`projects/${project.id}`);
  if(selected)return pageMetadata(`/${route}/`,locale,selected.name,selected.story[locale].summary);

  if (route === '' || route === 'about' || route === 'services' || route === 'contact') {
    const c=presentation[locale];
    const title=route===''?`${profile.name} — ${locale==='it'?'Siti web, AI e formazione':'Sitios web, IA y formación'}`:route==='about'?`${c.nav.about} — ${profile.name}`:c.nav[route];
    const description=route==='services'?c.servicesPageIntro:route==='contact'?c.contactPageIntro:route==='about'?c.aboutText:c.homeDescription;
    return pageMetadata(route?`/${route}/`:'/',locale,title,description);
  }
  if (route === 'projects') return pageMetadata('/projects/',locale,`${presentation[locale].nav.projects} — ${profile.name}`,showcaseCopy[locale].homeDescription);
  if (route === 'links') {
    return pageMetadata('/links/', locale, locale === 'it' ? 'Tutti i progetti e profili' : 'Todos los proyectos y perfiles', locale === 'it' ? showcaseCopy.it.homeDescription : showcaseCopy.es.homeDescription);
  }
  if (route === 'resources') {
    return pageMetadata('/resources/', locale, locale === 'it' ? 'Risorse gratuite' : 'Recursos gratuitos', locale === 'it' ? 'Checklist e modelli gratuiti per risposte AI, istruzioni più chiare e lezioni. Download diretto senza registrazione.' : 'Plantillas gratuitas para revisar respuestas de IA, escribir instrucciones y planificar clases. Descarga directa sin registro.');
  }
  if (route === 'projects/villa-pitosfori') {
    return pageMetadata('/projects/villa-pitosfori/', locale, "Villa All'Ombra dei Pitosfori", locale === 'it' ? 'Progetto di realizzazione web di una villa nel Salento, con link al sito ufficiale.' : 'Proyecto de creación web de una villa en Salento, con enlace al sitio oficial.');
  }
  if (route === 'projects/s-comodo') {
    const description = locale === 'it'
      ? 'Sito editoriale indipendente con articoli pubblicati e revisionati, fonti consultabili e uso trasparente dell’AI.'
      : 'Publicación editorial independiente con artículos revisados, fuentes consultables y uso transparente de IA.';
    return pageMetadata('/projects/s-comodo/', locale, 'S-COMODO — Editorial', description);
  }
  const legalKind: LegalKind | null = route === 'legal' ? 'notice' : route === 'legal/privacy' ? 'privacy' : route === 'legal/cookies' ? 'cookies' : null;
  if (legalKind) {
    const titles = {
      it: { notice: 'Informazioni legali', privacy: 'Informativa sulla privacy', cookies: 'Cookie e tecnologie locali' },
      es: { notice: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Cookies y tecnologías locales' },
    } as const;
    return pageMetadata(`/${route}/`, locale, titles[locale][legalKind], locale === 'it' ? 'Informazioni legali e privacy del portfolio personale PORTFOLIO.' : 'Información legal y de privacidad del portafolio personal PORTFOLIO.');
  }
  const project = projects.find(item => route === `projects/${item.id}`);
  const item = caseStudies.find(item => route === `cases/${item.id}`);
  const title = project?.name || (item ? t(locale, item.title) : route === 'projects' ? t(locale, 'Projects') : route === 'cases' ? t(locale, 'Case studies') : route === 'lab' ? t(locale, 'AI Evaluation Lab') : route === 'library' ? t(locale, 'Prometeus Library') : route === 'recruiter' ? t(locale, '60 second overview') : profile.name);
  const description = t(locale, project?.description || item?.summary || 'Prompt design, content evaluation and practical training, with documentary evidence and explicit limits.');
  const path = route ? `/${route}/` : '/';
  return pageMetadata(path, locale, title, description);
}


// Routes served by their own folder under app/[locale]/ instead of the shared catch-all.
export function hasOwnRoute(route: string) { return route === 'lab' || route === 'library' || /^(projects|cases)\//.test(route); }
export const localizedParams = (filter: (route: string) => boolean) => ['it', 'es'].flatMap(locale => routes.filter(filter).map(route => ({ locale, route })));
export type { Locale };
