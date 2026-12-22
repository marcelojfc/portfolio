import { notFound } from 'next/navigation';
import Project from '@/app/(english)/projects/[slug]/page';
import { ShowcaseDetail } from '@/components/project-showcase';
import { VillaPitosforiOverview } from '@/components/villa-pitosfori';
import { SComodoOverview } from '@/components/s-comodo-overview';
import { showcaseProjects } from '@/data/showcase';
import { localizedMetadata, localizedParams, routes, type Locale } from '../../localized-routes';

// Own route so project demos load only on project pages.
type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return localizedParams(route => route.startsWith('projects/')).map(({ locale, route }) => ({ locale, slug: route.split('/')[1] })); }
export async function generateMetadata({ params }: Props) { const { locale, slug } = await params; return localizedMetadata(locale, ['projects', slug]); }
export default async function LocalizedProject({ params }: Props) {
  const { locale, slug } = await params;
  if ((locale !== 'it' && locale !== 'es') || !routes.includes(`projects/${slug}`)) notFound();
  const selected = showcaseProjects.find(project => project.id === slug);
  if (selected) return <ShowcaseDetail project={selected} locale={locale} />;
  if (slug === 's-comodo') return <SComodoOverview locale={locale} />;
  if (slug === 'villa-pitosfori') return <VillaPitosforiOverview locale={locale} />;
  return <Project params={Promise.resolve<{ locale: Locale; slug: string }>({ locale, slug })} />;
}
