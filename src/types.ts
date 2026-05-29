/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductId = 'mug' | 'tshirt' | 'tote' | 'notebook' | 'hat' | 'phonecase';

export interface ProductMockup {
  id: ProductId;
  name: string;
  category: string;
  imageUrl: string;
  lifestyleImageUrl?: string;
  // Percentage coordinates (0-100) inside the image where the logo bounding container should reside by default
  defaultPlacement: {
    x: number;      // percentage, e.g., 50 (centered)
    y: number;      // percentage, e.g., 50
    width: number;  // percentage width relative to product image, e.g., 25
    height: number; // percentage height, e.g., 25
    rotation: number;
    allowColorize: boolean; // whether we can color tint this product
  };
  description: string;
}

export type LogoColorMode = 'original' | 'white' | 'black' | 'custom';

export interface CustomTextSettings {
  text: string;
  fontFamily: string;
  color: string;
  size: number; // point size
  x: number;    // percentage offset from center x
  y: number;    // percentage offset from center y
  rotation: number;
  opacity: number;
}

export interface LogoSettings {
  x: number;    // percentage offset from center x
  y: number;    // percentage offset from center y
  scale: number; // scale multiplier (e.g. 1.0)
  rotation: number; // in degrees
  opacity: number;  // 0 to 1
  blendMode: 'normal' | 'multiply' | 'screen' | 'overlay';
  colorMode: LogoColorMode;
  customColor: string;
}

export interface DefaultLogo {
  id: string;
  name: string;
  svgPath: string; // React-renderable or svg raw
  viewBox: string;
  color: string;
}
