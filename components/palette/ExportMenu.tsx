'use client';

import { Download } from 'lucide-react';
import { exportAsCSS, exportAsJSON, exportAsTailwind, downloadText, ExtendedPaletteItem } from '@/lib/exportUtils';

interface Format {
  id: string;
  label: string;
  ext: string;
  fn: (palette: ExtendedPaletteItem[]) => string;
}

const formats: Format[] = [
  { id: 'css',      label: 'CSS Variables',     ext: 'css',  fn: exportAsCSS },
  { id: 'json',     label: 'JSON',              ext: 'json', fn: exportAsJSON },
  { id: 'tailwind', label: 'Tailwind Config',   ext: 'js',   fn: exportAsTailwind },
];

interface ExportMenuProps {
  palette: ExtendedPaletteItem[];
  baseHex: string;
}

export default function ExportMenu({ palette, baseHex }: ExportMenuProps) {
  const handleExport = (format: Format) => {
    const content = format.fn(palette);
    downloadText(content, `palette-${baseHex.replace('#', '')}.${format.ext}`);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {formats.map(format => (
        <button
          key={format.id}
          onClick={() => handleExport(format)}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium
            border border-zinc-200 bg-white text-zinc-600
            hover:border-zinc-300 hover:text-zinc-900
            transition-all duration-150 shadow-sm"
        >
          <Download className="w-3 h-3" />
          {format.label}
        </button>
      ))}
    </div>
  );
}
