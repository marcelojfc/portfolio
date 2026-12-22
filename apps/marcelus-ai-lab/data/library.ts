import index from './library-index.json' with { type: 'json' };
import { repository } from './portfolio.ts';
import { entrySourceUrl, normalizeSearch, searchIndex, type LibraryEntry as Entry, type LibraryIndex } from './library-core.ts';

// Server-only entry point: import this from server components and tests, never from 'use client' files.
export const library: LibraryIndex = index;
export type LibraryEntry = Entry;
export { normalizeSearch };
export function searchLibrary(query: string, category = '') { return searchIndex(library, query, category); }
export function librarySourceUrl(entry: LibraryEntry) { return entrySourceUrl(repository, library, entry); }
