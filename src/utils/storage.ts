import { MMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

// @ts-ignore
export const storage = new MMKV();

export const mmkvStorage: StateStorage = {
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string) => {
    storage.set(name, value);
  },
  removeItem: (name: string) => {
    storage.delete(name);
  },
};
