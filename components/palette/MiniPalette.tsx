'use client';

import { ExtendedPaletteItem } from '@/lib/exportUtils';

interface MiniPaletteProps {
  palette: ExtendedPaletteItem[];
}

export default function MiniPalette({ palette }: MiniPaletteProps) {
  return (
    <div className="flex rounded-md overflow-hidden h-5 w-24 shrink-0">
      {palette.map((item, i) => (
        <div
          key={i}
          className="flex-1"
          style={{ backgroundColor: item.hex }}
        />
      ))}
    </div>
  );
}
