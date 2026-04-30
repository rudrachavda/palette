'use client';

import { Heart, Trash2, GripVertical } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { SavedItem } from '@/hooks/useSavedColors';
import { ExtendedPaletteItem } from '@/lib/exportUtils';

interface MiniPaletteProps {
  palette: ExtendedPaletteItem[];
}

function MiniPalette({ palette }: MiniPaletteProps) {
  return (
    <div className="flex rounded-md overflow-hidden h-5 w-24 shrink-0">
      {palette.map((item, i) => (
        <div key={i} className="flex-1" style={{ backgroundColor: item.hex }} />
      ))}
    </div>
  );
}

interface SavedPanelProps {
  saved: SavedItem[];
  onSelect: (item: SavedItem) => void;
  onUnsave: (hex: string) => void;
  onReorder: (startIndex: number, endIndex: number) => void;
}

export default function SavedPanel({ saved, onSelect, onUnsave, onReorder }: SavedPanelProps) {
  if (saved.length === 0) {
    return (
      <div className="py-10 text-center">
        <Heart className="w-5 h-5 text-zinc-300 mx-auto mb-2" />
        <p className="text-xs text-zinc-400">No saved colors yet</p>
      </div>
    );
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    onReorder(result.source.index, result.destination.index);
  };

  return (
    <div>
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">Saved</p>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="saved-colors">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-1.5"
            >
              {saved.map((item, index) => (
                <Draggable key={item.hex} draggableId={item.hex} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`group flex items-center gap-3 p-2.5 rounded-xl transition-colors
                        ${snapshot.isDragging
                          ? 'bg-zinc-50 shadow-lg ring-1 ring-zinc-200'
                          : 'hover:bg-zinc-50'
                        }`}
                    >
                      {/* Drag handle */}
                      <div
                        {...provided.dragHandleProps}
                        className="text-zinc-300 hover:text-zinc-400 cursor-grab active:cursor-grabbing shrink-0"
                      >
                        <GripVertical className="w-3.5 h-3.5" />
                      </div>

                      {/* Color dot */}
                      <div
                        className="w-7 h-7 rounded-lg shrink-0 shadow-sm cursor-pointer"
                        style={{ backgroundColor: item.hex }}
                        onClick={() => onSelect(item)}
                      />

                      {/* Mini palette + hex */}
                      <div
                        className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                        onClick={() => onSelect(item)}
                      >
                        <MiniPalette palette={item.palette} />
                        <p className="text-xs font-mono font-medium text-zinc-700 truncate">{item.hex}</p>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={e => { e.stopPropagation(); onUnsave(item.hex); }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-red-100 shrink-0"
                      >
                        <Trash2 className="w-3 h-3 text-red-400" />
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
