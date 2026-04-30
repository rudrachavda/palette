'use client';

import { useState } from 'react';
import { toHex, toRgb, getContrastColor, Color } from '@/lib/colorUtils';
import { Check, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ColorSwatchProps {
  label: string;
  color: Color;
  displayMode: 'hex' | 'rgb';
  index: number;
}

export default function ColorSwatch({ label, color, displayMode, index }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);

  const hexValue = toHex(color);
  const rgbValue = toRgb(color);
  const displayValue = displayMode === 'hex' ? hexValue : rgbValue;
  const contrast = getContrastColor(color);
  const isBase = label === 'Base';

  const handleCopy = () => {
    navigator.clipboard.writeText(displayValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.button
      onClick={handleCopy}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full rounded-xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
      style={{ backgroundColor: hexValue }}
      title={`Copy ${displayValue}`}
    >
      <div className={`aspect-square flex flex-col items-start justify-end p-3.5 transition-all duration-200`}>
        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-200"
          style={{ backgroundColor: contrast }}
        />

        {/* Copy indicator */}
        <div
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200"
          style={{ color: contrast }}
        >
          {copied
            ? <Check className="w-3.5 h-3.5" />
            : <Copy className="w-3.5 h-3.5" />
          }
        </div>

        {isBase && (
          <span
            className="text-[9px] font-semibold tracking-widest uppercase mb-1 opacity-60"
            style={{ color: contrast }}
          >
            Base
          </span>
        )}

        <span
          className="text-[11px] font-mono font-medium leading-tight opacity-80"
          style={{ color: contrast }}
        >
          {displayValue}
        </span>

        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[10px] font-medium mt-0.5 opacity-70"
            style={{ color: contrast }}
          >
            Copied!
          </motion.span>
        )}
      </div>
    </motion.button>
  );
}
