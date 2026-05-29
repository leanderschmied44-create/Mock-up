/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductMockup, LogoSettings, CustomTextSettings } from '../types';

/**
 * Loads an image URL and returns a Promise of HTMLImageElement
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // Support cross-origin assets if needed
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/**
 * Create an offscreen colorized version of an image
 */
export function getColorizedLogoCanvas(
  logoImg: HTMLImageElement,
  colorMode: 'original' | 'white' | 'black' | 'custom',
  customColor: string
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = logoImg.naturalWidth || 500;
  canvas.height = logoImg.naturalHeight || 500;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return canvas;

  // Draw base logo
  ctx.drawImage(logoImg, 0, 0);

  if (colorMode === 'original') return canvas;

  // Recolor using mask fill
  ctx.globalCompositeOperation = 'source-in';
  if (colorMode === 'white') {
    ctx.fillStyle = '#FFFFFF';
  } else if (colorMode === 'black') {
    ctx.fillStyle = '#000000';
  } else {
    ctx.fillStyle = customColor;
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return canvas;
}

interface RenderSettings {
  product: ProductMockup;
  logoImg: HTMLImageElement | null;
  logoSettings: LogoSettings;
  textSettings: CustomTextSettings;
  isTextEnabled: boolean;
  canvasResolution?: number; // width/height size of output image, defaults to match background
  backdropType?: 'studio' | 'lifestyle' | 'color';
  solidBgColor?: string;
}

/**
 * Composites the product, logo and text onto a high-resolution canvas
 */
export async function createMockupComposite({
  product,
  logoImg,
  logoSettings,
  textSettings,
  isTextEnabled,
  canvasResolution = 1200,
  backdropType = 'studio',
  solidBgColor = '#E2E8F0',
}: RenderSettings): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = canvasResolution;
  canvas.height = canvasResolution;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create standard 2D canvas context');

  // 1. Load and Draw the Background Product Mockup
  const activeBgSrc = backdropType === 'lifestyle' && product.lifestyleImageUrl
    ? product.lifestyleImageUrl
    : product.imageUrl;
    
  const bgImg = await loadImage(activeBgSrc);

  if (backdropType === 'color' && solidBgColor) {
    // Draw raw mockup background first
    ctx.drawImage(bgImg, 0, 0, canvasResolution, canvasResolution);

    // Apply multiply blending for solid color wash
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = solidBgColor;
    ctx.fillRect(0, 0, canvasResolution, canvasResolution);
    ctx.restore();
  } else {
    ctx.drawImage(bgImg, 0, 0, canvasResolution, canvasResolution);
  }

  // 2. Load and Draw Logo if present
  if (logoImg) {
    ctx.save();

    // Bounding Box calculations in percentage coordinates
    const defaultPlacement = product.defaultPlacement;
    const bx = (defaultPlacement.x / 100) * canvasResolution;
    const by = (defaultPlacement.y / 100) * canvasResolution;
    const bw = (defaultPlacement.width / 100) * canvasResolution;
    const bh = (defaultPlacement.height / 100) * canvasResolution;

    // Apply scaling and offsets
    const lx = bx + (logoSettings.x / 100) * bw;
    const ly = by + (logoSettings.y / 100) * bh;
    const sw = bw * logoSettings.scale;
    const sh = bh * logoSettings.scale;

    // Set layout parameters
    ctx.translate(lx, ly);
    ctx.rotate((logoSettings.rotation * Math.PI) / 180);
    ctx.globalAlpha = logoSettings.opacity;
    ctx.globalCompositeOperation = logoSettings.blendMode === 'normal' ? 'source-over' : logoSettings.blendMode;

    // Apply color tinting using offscreen mask compositing
    const processedLogo = getColorizedLogoCanvas(
      logoImg,
      logoSettings.colorMode,
      logoSettings.customColor
    );

    // Draw the logo centered around (0,0) inside our translated context
    ctx.drawImage(processedLogo, -sw / 2, -sh / 2, sw, sh);
    ctx.restore();
  }

  // 3. Draw Slogan Text if enabled
  if (isTextEnabled && textSettings.text.trim()) {
    ctx.save();

    // Text position based on placement reference
    const defaultPlacement = product.defaultPlacement;
    const bx = (defaultPlacement.x / 100) * canvasResolution;
    const by = (defaultPlacement.y / 100) * canvasResolution;
    
    const tx = bx + (textSettings.x / 100) * canvasResolution;
    const ty = by + (textSettings.y / 100) * canvasResolution;

    // Font sizing relative to canvas resolution
    // Standard text size in pt is scaled proportional to a 1000px canvas height
    const scaleFactor = canvasResolution / 1000;
    const fontSizePx = textSettings.size * scaleFactor;

    ctx.translate(tx, ty);
    ctx.rotate((textSettings.rotation * Math.PI) / 180);
    ctx.globalAlpha = textSettings.opacity;

    // Font selection mappings
    let fontStr = `${fontSizePx}px sans-serif`;
    if (textSettings.fontFamily === 'serif') {
      fontStr = `italic italic 600 ${fontSizePx}px "Playfair Display", Georgia, serif`;
    } else if (textSettings.fontFamily === 'display') {
      fontStr = `bold ${fontSizePx}px "Space Grotesk", sans-serif`;
    } else if (textSettings.fontFamily === 'mono') {
      fontStr = `500 ${fontSizePx}px "JetBrains Mono", monospace`;
    } else if (textSettings.fontFamily === 'script') {
      fontStr = `${fontSizePx * 1.2}px "Alex Brush", cursive`;
    } else {
      fontStr = `500 ${fontSizePx}px "Inter", sans-serif`;
    }
    
    ctx.font = fontStr;
    ctx.fillStyle = textSettings.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillText(textSettings.text, 0, 0);
    ctx.restore();
  }

  return canvas;
}
