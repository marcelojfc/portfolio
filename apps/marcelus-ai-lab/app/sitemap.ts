import type { MetadataRoute } from 'next';
import { locales, localizedPath } from '@/data/i18n';
import { absoluteUrl } from '@/data/site-metadata';
import { publicPortfolioPaths } from '@/data/showcase';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return publicPortfolioPaths.flatMap(path=>locales.map(locale=>({url:absoluteUrl(localizedPath(path,locale)),lastModified:'2026-12-05',alternates:{languages:Object.fromEntries(locales.map(language=>[language,absoluteUrl(localizedPath(path,language))]))}})));}
