'use client';

import { useState, FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ColorInputProps {
  onSubmit: (input: string) => void;
  error: string;
}

export default function ColorInput({ onSubmit, error }: ColorInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="#ff5733 or rgb(255, 87, 51)"
            spellCheck={false}
            className={`
              w-full h-11 px-4 text-sm font-mono rounded-xl border bg-white
              placeholder:text-zinc-400 text-zinc-900
              transition-all duration-200 outline-none
              focus:ring-2 focus:ring-zinc-900 focus:ring-offset-0
              ${error
                ? 'border-red-300 focus:ring-red-400'
                : 'border-zinc-200 hover:border-zinc-300'
              }
            `}
          />
        </div>
        <button
          type="submit"
          className="
            h-11 px-5 rounded-xl text-sm font-medium
            bg-zinc-900 text-white
            hover:bg-zinc-700 active:bg-zinc-800
            transition-all duration-150
            flex items-center gap-2 justify-center
            shrink-0 whitespace-nowrap
            shadow-sm hover:shadow-md
          "
        >
          Generate
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2.5 text-xs text-red-500 font-medium"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
