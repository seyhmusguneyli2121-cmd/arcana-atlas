export const STORAGE_KEYS = {
  journal: 'aa_journal',
  favorites: 'aa_favorites',
  notes: 'aa_notes',
  settings: 'aa_settings',
};

export function load<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
export function save(key: string, value: unknown) { localStorage.setItem(key, JSON.stringify(value)); }

export interface JournalEntry {
  id: string;
  date: string;
  spreadId: string;
  spreadName: string;
  cards: { position: string; cardId: string; reversed: boolean }[];
  interpretation: string;
  note: string;
}

export function getJournal(): JournalEntry[] { return load<JournalEntry[]>(STORAGE_KEYS.journal, []); }
export function addJournal(e: JournalEntry) { const j = getJournal(); j.unshift(e); save(STORAGE_KEYS.journal, j); }
export function removeJournal(id: string) { save(STORAGE_KEYS.journal, getJournal().filter(e => e.id !== id)); }

export function getFavorites(): string[] { return load<string[]>(STORAGE_KEYS.favorites, []); }
export function toggleFavorite(id: string) {
  const f = getFavorites();
  const i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  save(STORAGE_KEYS.favorites, f);
  return f.includes(id);
}
export function isFavorite(id: string) { return getFavorites().includes(id); }

export function getNote(cardId: string): string { const n = load<Record<string,string>>(STORAGE_KEYS.notes, {}); return n[cardId] || ''; }
export function setNote(cardId: string, text: string) { const n = load<Record<string,string>>(STORAGE_KEYS.notes, {}); n[cardId] = text; save(STORAGE_KEYS.notes, n); }