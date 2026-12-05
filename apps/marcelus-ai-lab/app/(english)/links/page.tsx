import { showcaseCopy } from '@/data/showcase';
import { LinkHub } from '@/components/link-hub';
import { pageMetadata } from '@/data/site-metadata';

export const metadata=pageMetadata('/links/','en','Projects and professional profiles',showcaseCopy.en.homeDescription);
export default function LinksPage() { return <LinkHub locale="en" />; }
