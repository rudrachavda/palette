'use client';

import { toHex, toRgb, getContrastColor, Color } from '@/lib/colorUtils';
import { motion } from 'framer-motion';

interface ColorPreviewProps {
  color: Color;
  displayMode: 'hex' | 'rgb';
}

export default function ColorPreview({ color, displayMode }: ColorPreviewProps) {
  const hexValue = toHex(color);
  const rgbValue = toRgb(color);
  const displayValue = displayMode === 'hex' ? hexValue : rgbValue;
  const contrast = getContrastColor(color);

  return (
    <motion.div
      key={hexValue}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full rounded-2xl overflow-hidden"
      style={{ backgroundColor: hexValue }}
    >
      <div className="aspect-[16/7] flex flex-col items-start justify-end p-7 sm:p-10">
        <p
          className="text-xs font-medium tracking-widest uppercase mb-1.5 opacity-70"
          style={{ color: contrast }}
        >
          Your Color
        </p>
        <p
          className="text-3xl sm:text-4xl font-semibold tracking-tight font-mono"
          style={{ color: contrast }}
        >
          {displayValue}
        </p>
      </div>
    </motion.div>
  );
}
