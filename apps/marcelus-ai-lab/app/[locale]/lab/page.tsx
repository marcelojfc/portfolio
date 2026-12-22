import { notFound } from 'next/navigation';
import Lab from '@/app/(english)/lab/page';
import { localizedMetadata, type Locale } from '../localized-routes';

// Own route so the evaluation demos load only here, not on every Italian/Spanish page.
type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'it' }, { locale: 'es' }]; }
export async function generateMetadata({ params }: Props) { const { locale } = await params; return localizedMetadata(locale, ['lab']); }
export default async function LocalizedLab({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'it' && locale !== 'es') notFound();
  return <Lab params={Promise.resolve<{ locale: Locale }>({ locale })} />;
}
