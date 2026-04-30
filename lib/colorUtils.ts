export interface Color {
  r: number;
  g: number;
  b: number;
}

export interface PaletteItem {
  label: string;
  color: Color;
}

/**
 * Parse a hex or RGB color string into { r, g, b }
 * Returns null if invalid.
 */
export function parseColor(input: string): Color | null {
  const str = input.trim();

  // Hex: #fff or #ffffff
  const hexMatch = str.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }

  // RGB: rgb(255, 87, 51)
  const rgbMatch = str.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1]);
    const g = parseInt(rgbMatch[2]);
    const b = parseInt(rgbMatch[3]);
    if ([r, g, b].every(v => v >= 0 && v <= 255)) {
      return { r, g, b };
    }
  }

  return null;
}

export function toHex({ r, g, b }: Color): string {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

export function toRgb({ r, g, b }: Color): string {
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Clamp a number between 0 and 255
 */
function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/**
 * Mix a color toward white (for lighter) or black (for darker).
 * factor: 0 = original, 1 = pure white/black
 */
function mixWith(color: Color, target: number, factor: number): Color {
  return {
    r: clamp(color.r + (target - color.r) * factor),
    g: clamp(color.g + (target - color.g) * factor),
    b: clamp(color.b + (target - color.b) * factor),
  };
}

/**
 * Generate palette: 2 lighter, the base, 2 darker
 */
export function generatePalette(baseColor: Color): PaletteItem[] {
  return [
    { label: 'Lighter 2', color: mixWith(baseColor, 255, 0.55) },
    { label: 'Lighter 1', color: mixWith(baseColor, 255, 0.28) },
    { label: 'Base',      color: baseColor },
    { label: 'Darker 1',  color: mixWith(baseColor, 0, 0.28) },
    { label: 'Darker 2',  color: mixWith(baseColor, 0, 0.55) },
  ];
}

/**
 * Determine if text on a color should be light or dark
 */
export function getContrastColor({ r, g, b }: Color): string {
  // Perceived luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? '#111111' : '#ffffff';
}
