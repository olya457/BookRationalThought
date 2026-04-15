import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SavedItem {
  id: string;
  title: string;
  body: string;
  type: 'archive' | 'note';
}

const STORAGE_KEY = 'vault_saved_items';

let items: SavedItem[] = [];
let loaded = false;
let loadingPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();

const notify = (): void => {
  listeners.forEach(fn => fn());
};

const persist = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('vaultStore persist error:', e);
  }
};

export const vaultStore = {
  isLoaded: (): boolean => loaded,

  load: async (): Promise<void> => {
    if (loaded) {
      return;
    }

    if (loadingPromise) {
      return loadingPromise;
    }

    loadingPromise = (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);

        if (raw) {
          const parsed = JSON.parse(raw);
          items = Array.isArray(parsed) ? parsed : [];
        } else {
          items = [];
        }
      } catch (e) {
        console.warn('vaultStore load error:', e);
        items = [];
      } finally {
        loaded = true;
        loadingPromise = null;
        notify();
      }
    })();

    return loadingPromise;
  },

  getAll: (): SavedItem[] => [...items],

  add: async (item: SavedItem): Promise<void> => {
    const exists = items.some(saved => saved.id === item.id && saved.type === item.type);

    if (exists) {
      return;
    }

    items = [...items, item];
    notify();
    await persist();
  },

  remove: async (id: string, type: 'archive' | 'note'): Promise<void> => {
    items = items.filter(saved => !(saved.id === id && saved.type === type));
    notify();
    await persist();
  },

  isSaved: (id: string, type: 'archive' | 'note'): boolean => {
    return items.some(saved => saved.id === id && saved.type === type);
  },

  clearAll: async (): Promise<void> => {
    items = [];
    notify();

    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('vaultStore clearAll error:', e);
    }
  },

  subscribe: (fn: () => void): (() => void) => {
    listeners.add(fn);

    return () => {
      listeners.delete(fn);
    };
  },
};