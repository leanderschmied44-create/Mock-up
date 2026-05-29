/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductMockup, LogoSettings, CustomTextSettings } from '../types';
import { PRODUCTS_MOCKUPS } from '../data/mockupsData';
import { Download, LayoutGrid, Eye, Check } from 'lucide-react';

interface MerchSuiteProps {
  logoUrl: string | null;
  logoSettings: LogoSettings;
  textSettings: CustomTextSettings;
  isTextEnabled: boolean;
  colorizedLogoUrl: string | null;
  activeProductId: string;
  onSelectProduct: (product: ProductMockup) => void;
  onDownloadProduct: (product: ProductMockup) => Promise<void>;
  backdropType: 'studio' | 'lifestyle' | 'color';
  solidBgColor: string;
}

export const MerchSuite: React.FC<MerchSuiteProps> = ({
  logoUrl,
  logoSettings,
  textSettings,
  isTextEnabled,
  colorizedLogoUrl,
  activeProductId,
  onSelectProduct,
  onDownloadProduct,
  backdropType,
  solidBgColor,
}) => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadClick = async (e: React.MouseEvent, product: ProductMockup) => {
    e.stopPropagation(); // Avoid selecting the card
    setDownloadingId(product.id);
    try {
      await onDownloadProduct(product);
    } catch (err) {
      console.error('Download failed', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const getFontFamilyClass = (font: string) => {
    switch (font) {
      case 'serif': return 'font-serif italic';
      case 'display': return 'font-display font-medium uppercase tracking-wider';
      case 'mono': return 'font-mono text-[6px]';
      case 'script': return 'font-script leading-none';
      default: return 'font-sans font-medium';
    }
  };

  return (
    <div className="bg-gray-50 border-t border-gray-200 p-6 space-y-4" id="merch-suite-view">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <LayoutGrid size={16} className="text-indigo-600" />
            Merch Collection Dashboard
          </h3>
          <p className="text-xs text-gray-500">
            Real-time multi-product collection preview. Designs apply to all materials concurrently.
          </p>
        </div>
        <span className="text-[10px] bg-indigo-100 text-indigo-700 font-mono font-bold px-2 py-0.5 rounded-full border border-indigo-200">
          Sync Active ({PRODUCTS_MOCKUPS.length} items)
        </span>
      </div>

      {/* Grid of micro-products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {PRODUCTS_MOCKUPS.map((prod) => {
          const isActive = prod.id === activeProductId;
          const defaultPlacement = prod.defaultPlacement;

          return (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className={`group cursor-pointer rounded-xl bg-white border p-3 hover:shadow-md transition-all relative ${
                isActive
                  ? 'border-indigo-600 ring-1 ring-indigo-600/30'
                  : 'border-gray-200 hover:border-gray-350'
              }`}
            >
              {/* Product Visual Container (Aspect 1:1) */}
              <div className="w-full aspect-square rounded-lg bg-gray-50 overflow-hidden relative border border-gray-150 mb-3 select-none">
                {/* Mockup backing image */}
                <img
                  src={backdropType === 'lifestyle' && prod.lifestyleImageUrl ? prod.lifestyleImageUrl : prod.imageUrl}
                  alt={prod.name}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Color backdrop overlay mix blend wash for realistic tinted mockups */}
                {backdropType === 'color' && solidBgColor && (
                  <div
                    className="absolute inset-0 pointer-events-none z-1"
                    style={{
                      backgroundColor: solidBgColor,
                      mixBlendMode: 'multiply',
                    }}
                  />
                )}

                {/* Logo Overlay Layer */}
                {logoUrl && (
                  <div
                    style={{
                      left: `${defaultPlacement.x}%`,
                      top: `${defaultPlacement.y}%`,
                      width: `${defaultPlacement.width}%`,
                      height: `${defaultPlacement.height}%`,
                      transform: `
                        translate(-50%, -50%)
                        translate(${logoSettings.x}%, ${logoSettings.y}%)
                        rotate(${logoSettings.rotation}deg)
                        scale(${logoSettings.scale})
                      `,
                      opacity: logoSettings.opacity,
                      mixBlendMode: logoSettings.blendMode,
                    }}
                    className="absolute flex items-center justify-center pointer-events-none select-none"
                  >
                    <img
                      src={colorizedLogoUrl || logoUrl}
                      alt="Mini Logo"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Text Overlay Layer */}
                {isTextEnabled && textSettings.text.trim() && (
                  <div
                    style={{
                      left: `${defaultPlacement.x}%`,
                      top: `${defaultPlacement.y}%`,
                      transform: `
                        translate(-50%, -50%)
                        translate(${textSettings.x}%, ${textSettings.y}%)
                        rotate(${textSettings.rotation}deg)
                        scale(0.4) /* Scale text down for miniature preview representation */
                      `,
                      opacity: textSettings.opacity,
                    }}
                    className="absolute p-0.5 pointer-events-none select-none whitespace-nowrap leading-none"
                  >
                    <span
                      style={{
                        color: textSettings.color,
                        fontSize: `${textSettings.size * 0.44}px`,
                      }}
                      className={`block ${getFontFamilyClass(textSettings.fontFamily)}`}
                    >
                      {textSettings.text}
                    </span>
                  </div>
                )}

                {/* Badge indicates if active editing model */}
                {isActive && (
                  <div className="absolute top-2 left-2 bg-indigo-600 text-white rounded-full p-1 shadow-md">
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}

                {/* Hover Stage Trigger Deck */}
                <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 backdrop-blur-3xs bg-black/5">
                  <div className="bg-white/90 shadow-lg text-neutral-800 rounded-lg p-2 flex items-center gap-1.5 text-xs font-semibold hover:bg-white scale-90 group-hover:scale-100 transition-transform">
                    <Eye size={12} className="text-indigo-600" /> Focus Studio
                  </div>
                </div>
              </div>

              {/* Title & Info Card */}
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block leading-none">
                      {prod.category}
                    </span>
                    <h4 className="text-xs font-bold text-gray-800 tracking-tight leading-tight mt-1 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                      {prod.name}
                    </h4>
                  </div>
                  
                  {/* Quick Export CTA */}
                  <button
                    onClick={(e) => handleDownloadClick(e, prod)}
                    disabled={downloadingId !== null}
                    className="p-1.5 rounded-lg border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/50 text-gray-400 hover:text-indigo-600 transition-all shadow-2xs cursor-pointer inline-flex items-center justify-center bg-white"
                    title="Export High-Res Mockup"
                  >
                    {downloadingId === prod.id ? (
                      <div className="w-3 h-3 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Download size={12} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
