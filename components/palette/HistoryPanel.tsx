'use client';

import { Trash2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { HistoryItem } from '@/hooks/useColorHistory';
import MiniPalette from './MiniPalette';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onRemove: (hex: string) => void;
  onClear: () => void;
}

export default function HistoryPanel({ history, onSelect, onRemove, onClear }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="py-10 text-center">
        <Clock className="w-5 h-5 text-zinc-300 mx-auto mb-2" />
        <p className="text-xs text-zinc-400">No history yet</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Recent</p>
        <button
          onClick={onClear}
          className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
        >
          Clear all
        </button>
      </div>
      <div className="space-y-1.5">
        <AnimatePresence initial={false}>
          {history.map(item => (
            <motion.div
              key={item.hex}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 cursor-pointer transition-colors"
                onClick={() => onSelect(item)}>
                {/* Base color dot */}
                <div
                  className="w-7 h-7 rounded-lg shrink-0 shadow-sm"
                  style={{ backgroundColor: item.hex }}
                />
                {/* Mini palette strip */}
                <MiniPalette palette={item.palette} />
                {/* Hex + time */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono font-medium text-zinc-700 truncate">{item.hex}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">
                    {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                  </p>
                </div>
                {/* Remove */}
                <button
                  onClick={e => { e.stopPropagation(); onRemove(item.hex); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-red-100"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
