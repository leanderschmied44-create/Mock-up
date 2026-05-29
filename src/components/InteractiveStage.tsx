/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { ProductMockup, LogoSettings, CustomTextSettings } from '../types';
import { Move, GripHorizontal, RotateCw, ZoomIn, ZoomOut, Maximize2, HelpCircle } from 'lucide-react';

interface InteractiveStageProps {
  product: ProductMockup;
  logoUrl: string | null;
  logoSettings: LogoSettings;
  setLogoSettings: React.Dispatch<React.SetStateAction<LogoSettings>>;
  textSettings: CustomTextSettings;
  setTextSettings: React.Dispatch<React.SetStateAction<CustomTextSettings>>;
  isTextEnabled: boolean;
  colorizedLogoUrl: string | null;
  backdropType: 'studio' | 'lifestyle' | 'color';
  solidBgColor: string;
}

export const InteractiveStage: React.FC<InteractiveStageProps> = ({
  product,
  logoUrl,
  logoSettings,
  setLogoSettings,
  textSettings,
  setTextSettings,
  isTextEnabled,
  colorizedLogoUrl,
  backdropType,
  solidBgColor,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Studio UI Controls
  const [showGrid, setShowGrid] = useState(false);
  const [showSafeBounds, setShowSafeBounds] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [stageBg, setStageBg] = useState<'light' | 'checkered' | 'dark'>('light');
  
  // Tracking drag target
  const [dragTarget, setDragTarget] = useState<'logo' | 'text' | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, initX: 0, initY: 0 });

  // Reset zoom on product change
  useEffect(() => {
    setZoom(1);
  }, [product.id]);

  // Pointer event handlers for unified mouse & touch drags
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    target: 'logo' | 'text'
  ) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    
    setDragTarget(target);
    const initX = target === 'logo' ? logoSettings.x : textSettings.x;
    const initY = target === 'logo' ? logoSettings.y : textSettings.y;
    
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      initX,
      initY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragTarget || !stageRef.current) return;
    
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    
    // Convert physical dragged pixels to percentage relative to the active container width and height
    const rect = stageRef.current.getBoundingClientRect();
    
    // Adjust logic based on target type
    if (dragTarget === 'logo') {
      // Safe boundary scaling factor: placement width determines the horizontal layout scale
      const bw = (product.defaultPlacement.width / 100) * rect.width;
      const bh = (product.defaultPlacement.height / 100) * rect.height;
      
      const pctX = dragStartRef.current.initX + (dx / bw) * 100;
      const pctY = dragStartRef.current.initY + (dy / bh) * 100;
      
      // Limit offset boundaries to keep inside the mockup printable zone
      setLogoSettings((prev) => ({
        ...prev,
        x: Math.max(-120, Math.min(120, pctX)),
        y: Math.max(-120, Math.min(120, pctY)),
      }));
    } else if (dragTarget === 'text') {
      const pctX = dragStartRef.current.initX + (dx / rect.width) * 100;
      const pctY = dragStartRef.current.initY + (dy / rect.height) * 100;
      
      setTextSettings((prev) => ({
        ...prev,
        x: Math.max(-50, Math.min(50, pctX)),
        y: Math.max(-50, Math.min(50, pctY)),
      }));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragTarget) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragTarget(null);
    }
  };

  const getFontFamilyClass = (font: string) => {
    switch (font) {
      case 'serif': return 'font-serif italic';
      case 'display': return 'font-display font-medium uppercase tracking-wider';
      case 'mono': return 'font-mono text-sm';
      case 'script': return 'font-script tracking-wide leading-none';
      default: return 'font-sans font-medium';
    }
  };

  return (
    <div className="flex flex-col h-full" id="interactive-stage">
      {/* Viewport Control Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-white/70 backdrop-blur-md">
        <div>
          <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
            Interactive Artboard
            <span className="text-[10px] font-mono select-none px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
              Live Preview
            </span>
          </h2>
          <p className="text-xs text-gray-500">Drag items to position, pinch or zoom to adjust</p>
        </div>

        {/* Floating actions */}
        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-gray-50">
            <button
              onClick={() => setZoom(z => Math.max(0.6, z - 0.2))}
              className="p-1 px-1.5 hover:bg-white rounded hover:shadow-xs transition-all text-gray-500 hover:text-gray-900"
              title="Zoom Out"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-xs font-mono font-medium px-1 text-gray-600 w-10 text-center select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(z => Math.min(2, z + 0.2))}
              className="p-1 px-1.5 hover:bg-white rounded hover:shadow-xs transition-all text-gray-500 hover:text-gray-900"
              title="Zoom In"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          {/* Toggle Guides */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded-lg border transition-all text-xs font-medium flex items-center gap-1 ${
              showGrid
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'
            }`}
            title="Toggle Alignment Grid"
          >
            Grid
          </button>

          <button
            onClick={() => setShowSafeBounds(!showSafeBounds)}
            className={`p-2 rounded-lg border transition-all text-xs font-medium flex items-center gap-1 ${
              showSafeBounds
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'
            }`}
            title="Toggle Printable Boundaries"
          >
            Safe Zone
          </button>

          {/* Backdrop presets */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
            <button
              onClick={() => setStageBg('light')}
              className={`p-2 px-3 text-xs font-medium transition-all ${
                stageBg === 'light' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Studio
            </button>
            <button
              onClick={() => setStageBg('checkered')}
              className={`p-2 px-3 text-xs font-medium transition-all ${
                stageBg === 'checkered' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Grid Check
            </button>
            <button
              onClick={() => setStageBg('dark')}
              className={`p-2 px-3 text-xs font-medium transition-all ${
                stageBg === 'dark' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* Main viewport area */}
      <div
        ref={containerRef}
        className={`flex-1 flex items-center justify-center p-6 min-h-[400px] overflow-auto transition-colors duration-300 relative select-none ${
          stageBg === 'light'
            ? 'bg-gray-50'
            : stageBg === 'dark'
            ? 'bg-gray-950'
            : 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] bg-slate-100'
        }`}
      >
        {/* Helper layout tips */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs text-gray-400 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xs px-2.5 py-1 rounded-full pointer-events-none">
          <HelpCircle size={12} />
          <span>Tap & drag components to align</span>
        </div>

        {/* Animated actual mockup canvas card */}
        <div
          ref={stageRef}
          style={{ transform: `scale(${zoom})` }}
          className="w-full max-w-[500px] aspect-square bg-white shadow-xl rounded-2xl overflow-hidden relative border border-gray-100 transition-transform duration-200 origin-center"
        >
          {/* Alignment grid line layer */}
          {showGrid && (
            <div className="absolute inset-0 z-10 pointer-events-none grid grid-cols-6 grid-rows-6 opacity-30">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-dashed border-indigo-600" />
              ))}
            </div>
          )}

          {/* Product template photo */}
          <img
            src={backdropType === 'lifestyle' && product.lifestyleImageUrl ? product.lifestyleImageUrl : product.imageUrl}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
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

          {/* Safe Print Zone Highlight */}
          <div
            style={{
              left: `${product.defaultPlacement.x}%`,
              top: `${product.defaultPlacement.y}%`,
              width: `${product.defaultPlacement.width}%`,
              height: `${product.defaultPlacement.height}%`,
              transform: `translate(-50%, -50%) rotate(${product.defaultPlacement.rotation}deg)`,
            }}
            className={`absolute rounded-xs pointer-events-none transition-colors border ${
              showSafeBounds
                ? 'border-dashed border-indigo-400/70 bg-indigo-50/5'
                : 'border-transparent'
            }`}
          >
            {showSafeBounds && (
              <span className="absolute -top-5 left-0 text-[9px] font-semibold text-indigo-500 uppercase tracking-widest leading-none select-none">
                Print Safe Zone
              </span>
            )}
          </div>

          {/* Vector Logo Container on product */}
          {logoUrl && (
            <div
              onPointerDown={(e) => handlePointerDown(e, 'logo')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                left: `${product.defaultPlacement.x}%`,
                top: `${product.defaultPlacement.y}%`,
                width: `${product.defaultPlacement.width}%`,
                height: `${product.defaultPlacement.height}%`,
                transform: `
                  translate(-50%, -50%)
                  translate(${logoSettings.x}%, ${logoSettings.y}%)
                  rotate(${logoSettings.rotation}deg)
                  scale(${logoSettings.scale})
                `,
                opacity: logoSettings.opacity,
                mixBlendMode: logoSettings.blendMode,
              }}
              className={`absolute flex items-center justify-center cursor-grab active:cursor-grabbing hover:ring-2 hover:ring-indigo-400 select-none group/logo ${
                dragTarget === 'logo' ? 'ring-2 ring-indigo-500 cursor-grabbing' : ''
              }`}
            >
              {/* Dynamic Logo Image */}
              <img
                src={colorizedLogoUrl || logoUrl}
                alt="Brand Logo Layer"
                className="w-full h-full object-contain pointer-events-none select-none"
                referrerPolicy="no-referrer"
              />

              {/* Selection indicators on hover/grab */}
              <div className="absolute -inset-1 border border-indigo-500/0 group-hover/logo:border-indigo-500/50 rounded pointer-events-none transition-colors" />
              <div className="absolute -top-3.5 right-0 bg-indigo-600 text-[8px] font-mono uppercase text-white px-1 py-0.5 rounded opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center gap-0.5 pointer-events-none">
                <Move size={8} /> Logo
              </div>
            </div>
          )}

          {/* Brand custom text container (Slogan) */}
          {isTextEnabled && textSettings.text.trim() && (
            <div
              onPointerDown={(e) => handlePointerDown(e, 'text')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                left: `${product.defaultPlacement.x}%`,
                top: `${product.defaultPlacement.y}%`,
                transform: `
                  translate(-50%, -50%)
                  translate(${textSettings.x}%, ${textSettings.y}%)
                  rotate(${textSettings.rotation}deg)
                `,
                opacity: textSettings.opacity,
              }}
              className={`absolute p-1 cursor-grab active:cursor-grabbing hover:ring-2 hover:ring-emerald-400 select-none group/text whitespace-nowrap leading-none ${
                dragTarget === 'text' ? 'ring-2 ring-emerald-500 cursor-grabbing' : ''
              }`}
            >
              {/* Customized typography display */}
              <span
                style={{
                  color: textSettings.color,
                  fontSize: `${textSettings.size * 0.44}px`, // Scaled for the local display layout container
                }}
                className={`select-none pointer-events-none block ${getFontFamilyClass(textSettings.fontFamily)}`}
              >
                {textSettings.text}
              </span>

              {/* Highlights */}
              <div className="absolute -inset-1 border border-emerald-500/0 group-hover/text:border-emerald-400/50 rounded pointer-events-none transition-all" />
              <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-[8px] font-mono uppercase text-white px-1 py-0.5 rounded opacity-0 group-hover/text:opacity-100 transition-opacity flex items-center gap-0.5 pointer-events-none">
                <Move size={8} /> Text
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
