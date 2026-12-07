import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

const chromeStorageAvailable =
  typeof chrome !== 'undefined' && !!chrome.storage?.local;

const storage = chromeStorageAvailable
  ? {
      getItem: (key: string) => {
        return new Promise<string | null>((resolve) => {
          chrome.storage.local.get([key], (result) => {
            const value = result[key];
            resolve(typeof value === 'string' ? value : null);
          });
        });
      },
      setItem: (key: string, value: string) => {
        return new Promise<void>((resolve) => {
          chrome.storage.local.set({ [key]: value }, () => {
            resolve();
          });
        });
      },
      removeItem: (key: string) => {
        return new Promise<void>((resolve) => {
          chrome.storage.local.remove([key], () => {
            resolve();
          });
        });
      },
    }
  : {
      getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
      setItem: (key: string, value: string) =>
        Promise.resolve(localStorage.setItem(key, value)),
      removeItem: (key: string) => Promise.resolve(localStorage.removeItem(key)),
    };

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    storage,
    flowType: 'implicit',
    detectSessionInUrl: false,
  },
});
