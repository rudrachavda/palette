'use client';

import { useState, ReactNode, useEffect } from 'react';
import { parseColor, generatePalette, toHex } from '@/lib/colorUtils';
import { useColorHistory, HistoryItem } from '@/hooks/useColorHistory';
import { useSavedColors, SavedItem } from '@/hooks/useSavedColors';
import { ExtendedPaletteItem } from '@/lib/exportUtils';
import ColorInput from '@/components/palette/ColorInput';
import ColorPreview from '@/components/palette/ColorPreview';
import ColorSwatch from '@/components/palette/ColorSwatch';
import DisplayToggle from '@/components/palette/DisplayToggle';
import ExportMenu from '@/components/palette/ExportMenu';
import SaveButton from '@/components/palette/SaveButton';
import HistoryPanel from '@/components/palette/HistoryPanel';
import SavedPanel from '@/components/palette/SavedPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Heart, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Home() {
  const [palette, setPalette] = useState<ExtendedPaletteItem[] | null>(null);
  const [activeHex, setActiveHex] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [displayMode, setDisplayMode] = useState<'hex' | 'rgb'>('hex');
  const [sidebarTab, setSidebarTab] = useState<null | 'history' | 'saved'>(null);

  const isMobile = useIsMobile();

  const { history, addToHistory, removeFromHistory, clearHistory } = useColorHistory();
  const { saved, saveColor, unsaveColor, isSaved, reorderSaved } = useSavedColors();

  useEffect(() => {
    if (isMobile && sidebarTab) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, sidebarTab]);

  const applyPalette = (rawPalette: ExtendedPaletteItem[], hexValue: string) => {
    // Normalize palette items to always have .hex on them for MiniPalette
    const normalized = rawPalette.map(item => ({
      ...item,
      hex: item.hex || toHex(item.color),
    }));
    setPalette(normalized);
    setActiveHex(hexValue);
  };

  const handleSubmit = (input: string) => {
    setError('');
    if (!input.trim()) { setError('Please enter a color value.'); return; }
    const parsed = parseColor(input);
    if (!parsed) { setError('Invalid color. Use hex (#ff5733) or RGB (rgb(255, 87, 51)).'); return; }
    const generated = generatePalette(parsed);
    const hex = toHex(parsed);
    const extendedPalette = generated.map(item => ({ ...item, hex: toHex(item.color) }));
    applyPalette(extendedPalette, hex);
    addToHistory(hex, extendedPalette);
  };

  const handleSelectFromPanel = (item: HistoryItem | SavedItem) => {
    applyPalette(item.palette, item.hex);
    setSidebarTab(null);
  };

  const toggleSidebar = (tab: 'history' | 'saved') => {
    setSidebarTab(prev => prev === tab ? null : tab);
  };

  const sidebarOpen = sidebarTab !== null;

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #e4e4e7 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.5,
        }}
      />

      {/* Top nav */}
      <header className="relative z-20 border-b border-zinc-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-5 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-900 tracking-tight">Palette</span>
          <div className="flex items-center gap-1">
            <NavButton
              icon={<Clock className="w-3.5 h-3.5" />}
              label="History"
              count={history.length}
              active={sidebarTab === 'history'}
              onClick={() => toggleSidebar('history')}
            />
            <NavButton
              icon={<Heart className="w-3.5 h-3.5" />}
              label="Saved"
              count={saved.length}
              active={sidebarTab === 'saved'}
              onClick={() => toggleSidebar('saved')}
            />
          </div>
        </div>
      </header>

      <div className="relative z-10 flex">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="max-w-2xl mx-auto px-5 py-16 sm:py-20">

            {/* Header */}
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full px-3.5 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium text-zinc-500 tracking-wide">Color Palette Generator</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.1] mb-4">
                Explore any color,<br />
                <span className="text-zinc-400">instantly.</span>
              </h1>
              <p className="text-base text-zinc-500 leading-relaxed max-w-md">
                Enter a hex or RGB value to generate a curated palette of lighter and darker shades.
              </p>
            </div>

            {/* Input */}
            <div className="mb-10">
              <ColorInput onSubmit={handleSubmit} error={error} />
            </div>

            {/* Results */}
            <AnimatePresence mode="wait">
              {palette && activeHex && (
                <motion.div
                  key={activeHex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-zinc-500">Palette</p>
                      <SaveButton
                        isSaved={isSaved(activeHex)}
                        onToggle={() =>
                          isSaved(activeHex)
                            ? unsaveColor(activeHex)
                            : saveColor(activeHex, palette)
                        }
                      />
                    </div>
                    <DisplayToggle mode={displayMode} onChange={setDisplayMode} />
                  </div>

                  {/* Preview */}
                  <div className="mb-5">
                    <ColorPreview color={palette[2].color} displayMode={displayMode} />
                  </div>

                  {/* Swatches */}
                  <div className="grid grid-cols-5 gap-2.5 mb-6">
                    {palette.map((item, i) => (
                      <ColorSwatch
                        key={i}
                        index={i}
                        label={item.label}
                        color={item.color}
                        displayMode={displayMode}
                      />
                    ))}
                  </div>

                  {/* Export */}
                  <div className="pt-4 border-t border-zinc-100">
                    <p className="text-xs text-zinc-400 mb-2.5">Export palette as</p>
                    <ExportMenu palette={palette} baseHex={activeHex} />
                  </div>

                  <p className="mt-4 text-xs text-zinc-400 text-center">
                    Click any swatch to copy its value
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="mt-20 pt-8 border-t border-zinc-100">
              <p className="text-xs text-zinc-400 text-center">
                Fully client-side · Saved to local storage
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar panel */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={isMobile ? { x: '100%' } : { width: 0, opacity: 0 }}
              animate={isMobile ? { x: 0 } : { width: 320, opacity: 1 }}
              exit={isMobile ? { x: '100%' } : { width: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={isMobile
                ? "fixed inset-0 z-[100] bg-white overflow-hidden"
                : "border-l border-zinc-100 bg-white overflow-hidden shrink-0 sticky top-14 h-[calc(100vh-3.5rem)]"
              }
            >
              <div className={`${isMobile ? 'w-full' : 'w-[320px]'} h-full flex flex-col`}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
                  <p className="text-sm font-semibold text-zinc-800">
                    {sidebarTab === 'history' ? 'History' : 'Saved Colors'}
                  </p>
                  <button
                    onClick={() => setSidebarTab(null)}
                    className="p-1 rounded-md hover:bg-zinc-100 text-zinc-400 hover:text-zinc-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-4">
                  {sidebarTab === 'history' ? (
                    <HistoryPanel
                      history={history}
                      onSelect={handleSelectFromPanel}
                      onRemove={removeFromHistory}
                      onClear={clearHistory}
                    />
                  ) : (
                    <SavedPanel
                      saved={saved}
                      onSelect={handleSelectFromPanel}
                      onUnsave={unsaveColor}
                      onReorder={reorderSaved}
                    />
                  )}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

interface NavButtonProps {
  icon: ReactNode;
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

function NavButton({ icon, label, count, active, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium
        transition-all duration-150
        ${active
          ? 'bg-zinc-900 text-white'
          : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
        }
      `}
    >
      {icon}
      {label}
      {count > 0 && (
        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold
          ${active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
          {count}
        </span>
      )}
    </button>
  );
}
