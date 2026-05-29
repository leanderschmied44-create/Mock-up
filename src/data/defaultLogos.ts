/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DefaultLogo } from '../types';

export const DEFAULT_LOGOS: DefaultLogo[] = [
  {
    id: 'solstice',
    name: 'Solstice Roasters',
    viewBox: '0 0 100 100',
    color: '#D97706', // Warm amber-600
    svgPath: `
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="50" cy="50" r="32" stroke-dasharray="1 1" stroke-width="0.75" />
        <circle cx="50" cy="50" r="24" />
        <!-- Sunbeams -->
        <path d="M50 14V8M50 86v6M14 50H8m86 0h6M26 26l-4-4m56 56l-4-4M26 74l-4 4m56-56l-4 4" />
        <!-- Waves / Mountain in circle -->
        <path d="M35 55c5-4 10-4 15 0s10 4 15 0" />
        <path d="M32 60c6-3 12-3 18 0s12 3 18 0" />
      </g>
      <text x="50" y="86" font-family="system-ui, sans-serif" font-size="6" font-weight="600" fill="currentColor" text-anchor="middle" letter-spacing="1">SOLSTICE CO.</text>
    `
  },
  {
    id: 'alpine',
    name: 'Alpine Trails',
    viewBox: '0 0 100 100',
    color: '#065F46', // Emerald-800
    svgPath: `
      <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <!-- Mountain peaks -->
        <path d="M30 65l20-30 20 30" />
        <path d="M45 65l12-18 12 18" />
        <!-- Pine trees -->
        <path d="M22 65V58" />
        <path d="M18 58l4-4 4 4z" fill="currentColor" />
        <path d="M78 65V55" />
        <path d="M74 55l4-5 4 5z" fill="currentColor" />
        <!-- Compass cross and star -->
        <circle cx="50" cy="50" r="40" stroke-dasharray="4 4" stroke-width="1" />
        <path d="M50 15L52 23L50 25L48 23Z" fill="currentColor" />
      </g>
      <text x="50" y="84" font-family="monospace" font-size="7" font-weight="700" fill="currentColor" text-anchor="middle" letter-spacing="2">ALPINE</text>
    `
  },
  {
    id: 'helix',
    name: 'Apex Lab Systems',
    viewBox: '0 0 100 100',
    color: '#2563EB', // Blue-600
    svgPath: `
      <g stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round">
        <!-- Abstract geometry (Helix-like cube) -->
        <path d="M50 15L85 35V75L50 95L15 75V35Z" stroke-dasharray="2 2" stroke-width="1" />
        <path d="M50 15L50 55" />
        <path d="M50 55L15 35" />
        <path d="M50 55L85 35" />
        <path d="M50 55L50 95" />
        
        <circle cx="50" cy="15" r="5" fill="currentColor" stroke="none" />
        <circle cx="85" cy="35" r="5" fill="currentColor" stroke="none" />
        <circle cx="85" cy="75" r="5" fill="currentColor" stroke="none" />
        <circle cx="50" cy="95" r="5" fill="currentColor" stroke="none" />
        <circle cx="15" cy="75" r="5" fill="currentColor" stroke="none" />
        <circle cx="15" cy="35" r="5" fill="currentColor" stroke="none" />
        <circle cx="50" cy="55" r="4" fill="currentColor" stroke="none" />
      </g>
      <text x="50" y="87" font-family="sans-serif" font-weight="bold" font-size="6.5" fill="currentColor" text-anchor="middle" letter-spacing="1.5">A P E X_L A B</text>
    `
  },
  {
    id: 'bloom',
    name: 'Bloom Essentials',
    viewBox: '0 0 100 100',
    color: '#DB2777', // Pink-600
    svgPath: `
      <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <!-- Botanical leaf line-art -->
        <path d="M50 20c-5 12-15 15-20 22c-6 8-2 18 6 18c12 0 14-16 14-16s2 16 14 16c8 0 12-10 6-18c-5-7-15-10-20-22z" />
        <path d="M50 20v40" stroke-width="1" />
        <path d="M42 35c4 2 8 1 8 1" stroke-width="1" />
        <path d="M58 42c-4 2-8 1-8 1" stroke-width="1" />
        <circle cx="50" cy="76" r="3" fill="currentColor" />
      </g>
      <text x="50" y="89" font-family="serif" font-style="italic" font-size="7" fill="currentColor" text-anchor="middle" letter-spacing="1">bloom</text>
    `
  },
  {
    id: 'monolith',
    name: 'Monolith Records',
    viewBox: '0 0 100 100',
    color: '#0F172A', // Slate-900 (Dark grey/black)
    svgPath: `
      <g fill="currentColor" stroke="none">
        <!-- Brutalist monolith silhouette -->
        <rect x="42" y="15" width="16" height="45" rx="1" />
        <rect x="30" y="30" width="8" height="30" rx="1" opacity="0.6" />
        <rect x="62" y="30" width="8" height="30" rx="1" opacity="0.6" />
        <rect x="20" y="45" width="6" height="15" rx="1" opacity="0.3" stroke="none" />
        <rect x="74" y="45" width="6" height="15" rx="1" opacity="0.3" stroke="none" />
      </g>
      <text x="50" y="82" font-family="monospace" font-weight="900" font-size="7" fill="currentColor" text-anchor="middle" letter-spacing="2">M O N O</text>
    `
  }
];

// Helper to convert raw default logo template into a displayable data URL
export function getLogoDataUri(logo: DefaultLogo, customColor?: string): string {
  const finalColor = customColor || logo.color;
  // Replace currentColor with the explicit HEX or RGB so it loads in <img> and <canvas>
  const replacedPath = logo.svgPath.replace(/currentColor/g, finalColor);
  const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logo.viewBox}">${replacedPath}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
}
