// Pure library helpers. They import no catalogue data, so client code can use them
// while the 2,060-entry index stays on the Library page only (passed in as a prop).
export type LibraryEntry = { id: string; title: string; category: string; path: string; line: number; reviewRequired: boolean };
export type LibraryCategory = { id: string; label: string; count: number };
export type LibraryIndex = { sourceCommit: string; categories: LibraryCategory[]; entries: LibraryEntry[] };

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it').trim();
}
const orders = new WeakMap<LibraryIndex, LibraryEntry[]>();
function browseOrder(library: LibraryIndex) {
  const cached = orders.get(library); if (cached) return cached;
  const priorityAreas = ['03', '24', '15', '05', ...library.categories.map(area => area.id).filter(id => !['03', '24', '15', '05'].includes(id))];
  const startingEntries = priorityAreas.map(id => library.entries.find(entry => entry.category === id)!).filter(Boolean);
  const startingIds = new Set(startingEntries.map(entry => entry.id));
  const order = [...startingEntries, ...library.entries.filter(entry => !startingIds.has(entry.id))];
  orders.set(library, order); return order;
}
export function searchIndex(library: LibraryIndex, query: string, category = '') {
  const terms = normalizeSearch(query.slice(0, 120)).split(/\s+/).filter(Boolean);
  const source = !terms.length && !category ? browseOrder(library) : library.entries;
  return source.filter(entry => (!category || entry.category === category) && terms.every(term => normalizeSearch(entry.title).includes(term)));
}
export function entrySourceUrl(repository: string, library: Pick<LibraryIndex, 'sourceCommit'>, entry: LibraryEntry) {
  return `${repository}/blob/${library.sourceCommit}/${entry.path}#L${entry.line}`;
}
