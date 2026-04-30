# Palette

A minimal, client-side web application for generating, managing, and exporting color palettes. Palette allows designers and developers to explore color variations instantly by providing a base hex or RGB value and generating a curated set of lighter and darker shades.

## Features

- Color Generation: Input any Hex or RGB value to instantly generate a five-step palette consisting of the base color along with two lighter and two darker variations.
- Format Support: Toggle between Hex and RGB display modes for all color values.
- Color History: Automatically tracks recently generated palettes. History is persisted locally in the browser.
- Saved Palettes: Save your favorite colors and palettes for quick access. Includes drag-and-drop reordering for organization.
- Export Options: Export generated palettes in multiple formats, including CSS variables, JSON, and Tailwind CSS configuration snippets.
- Interactive Swatches: Click any color swatch to copy its value directly to your clipboard.
- Contrast Detection: Intelligent text color selection (light or dark) for swatches based on perceived luminance to ensure readability.
- Privacy Focused: All data is stored locally in the browser's storage. No data is sent to a server.

## Technology Stack

- Framework: Next.js 16 (React 19)
- Language: TypeScript
- Styling: Tailwind CSS 4
- Animations: Framer Motion
- Icons: Lucide React
- Drag and Drop: @hello-pangea/dnd

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   bash
   git clone https://github.com/yourusername/palette.git
   cd palette
   

2. Install dependencies:
   bash
   npm install
   

3. Start the development server:
   bash
   npm run dev
   

4. Open http://localhost:3000 in your browser to see the application.

## Build and Deployment

To create an optimized production build:

bash
npm run build
npm run start


The application is designed to be easily deployed on platforms like Vercel or Netlify.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
