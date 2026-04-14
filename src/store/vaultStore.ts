export interface SavedItem {
  id: string;
  title: string;
  body: string;
  type: 'archive' | 'note';
}

let items: SavedItem[] = [];
const listeners: Set<() => void> = new Set();

const notify = (): void => {
  listeners.forEach(fn => fn());
};

export const vaultStore = {
  getAll: (): SavedItem[] => [...items],

  add: (item: SavedItem): void => {
    const exists = items.some(s => s.id === item.id && s.type === item.type);
    if (!exists) {
      items = [...items, item];
      notify();
    }
  },

  remove: (id: string, type: 'archive' | 'note'): void => {
    items = items.filter(s => !(s.id === id && s.type === type));
    notify();
  },

  isSaved: (id: string, type: 'archive' | 'note'): boolean =>
    items.some(s => s.id === id && s.type === type),

  subscribe: (fn: () => void): (() => void) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};