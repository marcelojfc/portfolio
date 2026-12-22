import { notFound } from 'next/navigation';
import Case from '@/app/(english)/cases/[slug]/page';
import { localizedMetadata, localizedParams, routes, type Locale } from '../../localized-routes';

// Own route so the fact-check demo code loads only on case pages.
type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return localizedParams(route => route.startsWith('cases/')).map(({ locale, route }) => ({ locale, slug: route.split('/')[1] })); }
export async function generateMetadata({ params }: Props) { const { locale, slug } = await params; return localizedMetadata(locale, ['cases', slug]); }
export default async function LocalizedCase({ params }: Props) {
  const { locale, slug } = await params;
  if ((locale !== 'it' && locale !== 'es') || !routes.includes(`cases/${slug}`)) notFound();
  return <Case params={Promise.resolve<{ locale: Locale; slug: string }>({ locale, slug })} />;
}
