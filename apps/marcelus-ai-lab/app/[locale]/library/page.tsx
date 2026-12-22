import { notFound } from 'next/navigation';
import LibraryPage from '@/app/(english)/library/page';
import { localizedMetadata, type Locale } from '../localized-routes';

// Own route so the 2,060-entry catalogue loads only here, not on every Italian/Spanish page.
type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'it' }, { locale: 'es' }]; }
export async function generateMetadata({ params }: Props) { const { locale } = await params; return localizedMetadata(locale, ['library']); }
export default async function LocalizedLibrary({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'it' && locale !== 'es') notFound();
  return <LibraryPage params={Promise.resolve<{ locale: Locale }>({ locale })} />;
}
