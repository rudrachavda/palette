'use client';

import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface SaveButtonProps {
  isSaved: boolean;
  onToggle: () => void;
}

export default function SaveButton({ isSaved, onToggle }: SaveButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={`
        inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium
        border transition-all duration-200
        ${isSaved
          ? 'border-rose-200 bg-rose-50 text-rose-500 hover:bg-rose-100'
          : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:text-zinc-800'
        }
      `}
    >
      <motion.div
        animate={{ scale: isSaved ? [1, 1.35, 1] : 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Heart className={`w-3 h-3 ${isSaved ? 'fill-rose-500' : ''}`} />
      </motion.div>
      {isSaved ? 'Saved' : 'Save'}
    </button>
  );
}
