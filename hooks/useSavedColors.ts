import { useState, useEffect } from 'react';
import { ExtendedPaletteItem } from '@/lib/exportUtils';

const STORAGE_KEY = 'palette_saved';

export interface SavedItem {
  hex: string;
  palette: ExtendedPaletteItem[];
  savedAt: number;
}

export function useSavedColors() {
  const [saved, setSaved] = useState<SavedItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {}
  }, [saved]);

  const saveColor = (hexValue: string, palette: ExtendedPaletteItem[]) => {
    setSaved(prev => {
      if (prev.some(item => item.hex === hexValue)) return prev;
      return [{ hex: hexValue, palette, savedAt: Date.now() }, ...prev];
    });
  };

  const unsaveColor = (hex: string) => {
    setSaved(prev => prev.filter(item => item.hex !== hex));
  };

  const isSaved = (hex: string) => saved.some(item => item.hex === hex);

  const reorderSaved = (startIndex: number, endIndex: number) => {
    setSaved(prev => {
      const result = [...prev];
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  };

  return { saved, saveColor, unsaveColor, isSaved, reorderSaved };
}
