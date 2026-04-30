import { useState, useEffect } from 'react';
import { ExtendedPaletteItem } from '@/lib/exportUtils';

const STORAGE_KEY = 'palette_history';
const MAX_HISTORY = 20;

export interface HistoryItem {
  hex: string;
  palette: ExtendedPaletteItem[];
  timestamp: number;
}

export function useColorHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(() => {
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {}
  }, [history]);

  const addToHistory = (hexValue: string, palette: ExtendedPaletteItem[]) => {
    setHistory(prev => {
      const filtered = prev.filter(item => item.hex !== hexValue);
      const newEntry: HistoryItem = { hex: hexValue, palette, timestamp: Date.now() };
      return [newEntry, ...filtered].slice(0, MAX_HISTORY);
    });
  };

  const removeFromHistory = (hex: string) => {
    setHistory(prev => prev.filter(item => item.hex !== hex));
  };

  const clearHistory = () => setHistory([]);

  return { history, addToHistory, removeFromHistory, clearHistory };
}
