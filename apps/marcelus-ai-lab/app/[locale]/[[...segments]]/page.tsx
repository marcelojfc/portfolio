import { notFound } from 'next/navigation';
import Home from '@/app/(english)/page';
import Projects from '@/app/(english)/projects/page';
import Cases from '@/app/(english)/cases/page';
import About from '@/app/(english)/about/page';
import Recruiter from '@/app/(english)/recruiter/page';
import { FreeResources } from '@/components/free-resources';
import { LegalPage, type LegalKind } from '@/components/legal-pages';
import { hasOwnRoute, localizedMetadata, routes } from '../localized-routes';
import { type Locale } from '@/data/i18n';
import { ServicesPage, ContactPage } from '@/components/services';
import { LinkHub } from '@/components/link-hub';

export const dynamicParams = false;
export function generateStaticParams() { return ['it', 'es'].flatMap(locale => routes.filter(route => !hasOwnRoute(route)).map(route => ({ locale, segments: route ? route.split('/') : [] }))); }
type Props = { params: Promise<{ locale: string; segments?: string[] }> };
export async function generateMetadata({ params }: Props) { const { locale, segments = [] } = await params; return localizedMetadata(locale, segments); }

export default async function LocalizedPage({ params }: Props) {
  const { locale, segments = [] } = await params;
  if (locale !== 'it' && locale !== 'es') notFound();
  const route = segments.join('/');
  if (!routes.includes(route) || hasOwnRoute(route)) notFound();
  const pageParams = Promise.resolve<{ locale: Locale }>({ locale });
  if (route === '') return <Home params={pageParams} />;
  if (route === 'services') return <ServicesPage locale={locale}/>;
  if (route === 'contact') return <ContactPage locale={locale}/>;
  if (route === 'projects') return <Projects params={pageParams} />;
  if (route === 'resources') return <FreeResources locale={locale} />;
  if (route === 'links') return <LinkHub locale={locale} />;
  if (route === 'cases') return <Cases params={pageParams} />;
  if (route === 'about') return <About params={pageParams} />;
  if (route === 'recruiter') return <Recruiter params={pageParams} />;
  if (route === 'legal' || route === 'legal/privacy' || route === 'legal/cookies') {
    const kind: LegalKind = route === 'legal' ? 'notice' : route === 'legal/privacy' ? 'privacy' : 'cookies';
    return <LegalPage locale={locale} kind={kind} />;
  }
  notFound();
}
