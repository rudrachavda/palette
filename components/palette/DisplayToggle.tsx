'use client';

interface DisplayToggleProps {
  mode: 'hex' | 'rgb';
  onChange: (mode: 'hex' | 'rgb') => void;
}

export default function DisplayToggle({ mode, onChange }: DisplayToggleProps) {
  return (
    <div className="flex items-center bg-zinc-100 rounded-lg p-0.5 gap-0.5">
      {(['hex', 'rgb'] as const).map(m => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={`
            px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200
            ${mode === m
              ? 'bg-white text-zinc-900 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-700'
            }
          `}
        >
          {m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
