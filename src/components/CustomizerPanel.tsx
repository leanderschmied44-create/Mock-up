/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { DefaultLogo, LogoSettings, CustomTextSettings, LogoColorMode } from '../types';
import { DEFAULT_LOGOS } from '../data/defaultLogos';
import { Upload, Type, RefreshCw, X, Sliders, Palette, ChevronRight, Check } from 'lucide-react';

interface CustomizerPanelProps {
  logoSettings: LogoSettings;
  setLogoSettings: React.Dispatch<React.SetStateAction<LogoSettings>>;
  textSettings: CustomTextSettings;
  setTextSettings: React.Dispatch<React.SetStateAction<CustomTextSettings>>;
  isTextEnabled: boolean;
  setIsTextEnabled: (enabled: boolean) => void;
  onLogoUpload: (file: File) => void;
  selectedDefaultLogoId: string | null;
  setSelectedDefaultLogoId: (id: string | null) => void;
  activeTab: 'logo' | 'text' | 'adjust';
  setActiveTab: (tab: 'logo' | 'text' | 'adjust') => void;
  backdropType: 'studio' | 'lifestyle' | 'color';
  setBackdropType: (type: 'studio' | 'lifestyle' | 'color') => void;
  solidBgColor: string;
  setSolidBgColor: (color: string) => void;
}

const BRAND_PALETTE = [
  { name: 'Pitch Black', value: '#111827' },
  { name: 'Pure White', value: '#FFFFFF' },
  { name: 'Royal Blue', value: '#2563EB' },
  { name: 'Forest Green', value: '#059669' },
  { name: 'Warm Crimson', value: '#DC2626' },
  { name: 'Sunny Mustard', value: '#D97706' },
  { name: 'Deep Purple', value: '#7C3AED' },
  { name: 'Rose Petal', value: '#DB2777' },
];

export const CustomizerPanel: React.FC<CustomizerPanelProps> = ({
  logoSettings,
  setLogoSettings,
  textSettings,
  setTextSettings,
  isTextEnabled,
  setIsTextEnabled,
  onLogoUpload,
  selectedDefaultLogoId,
  setSelectedDefaultLogoId,
  activeTab,
  setActiveTab,
  backdropType,
  setBackdropType,
  solidBgColor,
  setSolidBgColor,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onLogoUpload(e.target.files[0]);
    }
  };

  const resetLogoToCenter = () => {
    setLogoSettings((prev) => ({
      ...prev,
      x: 0,
      y: 0,
      scale: 1.0,
      rotation: 0,
      opacity: 1,
      blendMode: 'normal',
    }));
  };

  const resetTextToCenter = () => {
    setTextSettings((prev) => ({
      ...prev,
      x: 0,
      y: 45, // sits slightly below default logo
      rotation: 0,
      size: 32,
      opacity: 1,
    }));
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200" id="customizer-panel">
      {/* Tab Header Navigation */}
      <div className="flex border-b border-gray-100 bg-gray-50/50">
        <button
          onClick={() => setActiveTab('logo')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'logo'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <Palette size={14} />
          Logo Design
        </button>
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'text'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <Type size={14} />
          Brand Text
        </button>
        <button
          onClick={() => setActiveTab('adjust')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'adjust'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <Sliders size={14} />
          Fine Adjust
        </button>
      </div>

      {/* Tab Panels Contents */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* TAB 1: LOGO SELECTION AND UPLOAD DESIGN */}
        {activeTab === 'logo' && (
          <div className="space-y-6 animate-fade-in">
            {/* File Uploader */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Brand Logo Source
              </label>
              
              <div
                onClick={triggerUploadClick}
                className="group border-2 border-dashed border-gray-200 hover:border-indigo-300 rounded-xl p-6 text-center cursor-pointer transition-all bg-slate-50/50 hover:bg-indigo-50/10"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/png, image/jpeg, image/jpg, image/svg+xml"
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white shadow-xs border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors">
                    <Upload size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-800 block">
                      Upload custom logo
                    </span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">
                      PNG, JPG, SVG with transparent background preferred
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Default Presets Vector Assets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                  Select Studio Preset
                </label>
                {selectedDefaultLogoId && (
                  <button
                    onClick={() => setSelectedDefaultLogoId(null)}
                    className="text-[10px] text-gray-500 hover:text-indigo-600 flex items-center gap-0.5"
                  >
                    Clear preset
                  </button>
                )}
              </div>
              <div className="grid grid-cols-5 gap-2">
                {DEFAULT_LOGOS.map((logo) => {
                  const isActive = selectedDefaultLogoId === logo.id;
                  const displayColor = logoSettings.customColor && logoSettings.colorMode === 'custom'
                    ? logoSettings.customColor
                    : logoSettings.colorMode === 'white'
                    ? '#CCCCCC'
                    : logoSettings.colorMode === 'black'
                    ? '#0F172A'
                    : logo.color;
                    
                  const replacedSvgPath = logo.svgPath.replace(/currentColor/g, displayColor);

                  return (
                    <button
                      key={logo.id}
                      onClick={() => {
                        setSelectedDefaultLogoId(logo.id);
                        if (logoSettings.colorMode === 'original') {
                          setLogoSettings((prev) => ({
                            ...prev,
                            customColor: logo.color,
                          }));
                        }
                      }}
                      className={`aspect-square rounded-xl p-1.5 border-2 flex flex-col items-center justify-center transition-all bg-white relative hover:scale-105 ${
                        isActive
                          ? 'border-indigo-600 shadow-sm bg-indigo-50/10'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                      title={logo.name}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox={logo.viewBox}
                        className="w-full h-full object-contain pointer-events-none"
                        dangerouslySetInnerHTML={{ __html: replacedSvgPath }}
                      />
                      {isActive && (
                        <div className="absolute top-1 right-1 w-3 h-3 bg-indigo-600 rounded-full flex items-center justify-center text-[10px] text-white">
                          <Check size={8} strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tint Color Deck */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Logo Tint Options
              </label>

              {/* Tint Modes Grid */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-gray-50 rounded-lg">
                {(['original', 'white', 'black', 'custom'] as LogoColorMode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setLogoSettings((prev) => ({ ...prev, colorMode: mode }))}
                    className={`py-1.5 px-2 text-[10px] font-semibold rounded-md capitalize transition-all ${
                      logoSettings.colorMode === mode
                        ? 'bg-white text-gray-900 shadow-xs'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Color swatches if custom tint checked */}
              {logoSettings.colorMode === 'custom' && (
                <div className="space-y-2 animate-fade-in">
                  <div className="grid grid-cols-8 gap-2">
                    {BRAND_PALETTE.map((clr) => (
                      <button
                        key={clr.value}
                        onClick={() => setLogoSettings((prev) => ({ ...prev, customColor: clr.value }))}
                        className={`w-6 h-6 rounded-full border border-gray-200 transition-transform ${
                          logoSettings.customColor.toLowerCase() === clr.value.toLowerCase()
                            ? 'scale-125 ring-2 ring-indigo-500 ring-offset-2'
                            : 'hover:scale-110'
                        }`}
                        style={{ backgroundColor: clr.value }}
                        title={clr.name}
                      />
                    ))}
                    
                    {/* Custom Hex Color Picker */}
                    <div className="relative group">
                      <input
                        type="color"
                        value={logoSettings.customColor}
                        onChange={(e) => setLogoSettings((prev) => ({ ...prev, customColor: e.target.value }))}
                        className="w-6 h-6 rounded-full border border-gray-200 cursor-pointer overflow-hidden p-0 bg-transparent"
                      />
                    </div>
                  </div>
                  
                  {/* Hex input box */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 font-mono font-medium">Hex Value:</span>
                    <input
                      type="text"
                      value={logoSettings.customColor}
                      onChange={(e) => setLogoSettings((prev) => ({ ...prev, customColor: e.target.value }))}
                      className="border border-gray-200 rounded px-2 py-0.5 text-xs font-mono w-24 text-gray-800"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Blending Presets */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Texture Blend Mode
              </label>
              
              <select
                value={logoSettings.blendMode}
                onChange={(e) => setLogoSettings((prev) => ({
                  ...prev,
                  blendMode: e.target.value as LogoSettings['blendMode'],
                }))}
                className="w-full border border-gray-200 hover:border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-800 bg-white shadow-xs focus:ring-1 focus:ring-indigo-500"
              >
                <option value="normal">Standard Overlay (Crisp vector/colors)</option>
                <option value="multiply">Multiply (Darken shadows into fabric)</option>
                <option value="overlay">Overlay (Highlights pass through logo)</option>
                <option value="screen">Screen (Ideal for bright details on dark items)</option>
              </select>
              <p className="text-[10px] text-gray-400">
                Blend modes merge pixels to capture the natural shade, folds, and surface texture of the mockups.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: OVERLAY TEXT SETUP */}
        {activeTab === 'text' && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Brand Text Elements
              </label>
              <button
                onClick={() => setIsTextEnabled(!isTextEnabled)}
                className={`py-1 px-2.5 rounded-full text-[10px] font-semibold border transition-all ${
                  isTextEnabled
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-gray-100 text-gray-500 border-gray-200'
                }`}
              >
                {isTextEnabled ? 'Active' : 'Disabled'}
              </button>
            </div>

            {isTextEnabled ? (
              <div className="space-y-4">
                {/* Text String Input */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-600 block">Slogan / Custom Text</span>
                  <input
                    type="text"
                    value={textSettings.text}
                    onChange={(e) => setTextSettings((prev) => ({ ...prev, text: e.target.value }))}
                    placeholder="e.g. EST. 2026, CHILL VIBES"
                    className="w-full border border-gray-200 hover:border-gray-300 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-gray-800 focus:ring-1 focus:ring-emerald-400"
                  />
                </div>

                {/* Font pairing choice */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-600 block">Typography Mood</span>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { key: 'sans', name: 'Inter (Sleek Clean Sans)', preview: 'font-sans' },
                      { key: 'display', name: 'Space Grotesk (Tech Modern)', preview: 'font-display uppercase tracking-wider' },
                      { key: 'serif', name: 'Playfair (Editorial Serif)', preview: 'font-serif italic' },
                      { key: 'script', name: 'Alex Brush (Expressive Script)', preview: 'font-script text-lg' },
                      { key: 'mono', name: 'JetBrains (Brutalist Code)', preview: 'font-mono' },
                    ].map((fnt) => (
                      <button
                        key={fnt.key}
                        onClick={() => setTextSettings((prev) => ({ ...prev, fontFamily: fnt.key }))}
                        className={`p-2 border rounded-lg text-left flex items-center justify-between transition-all ${
                          textSettings.fontFamily === fnt.key
                            ? 'border-emerald-500 bg-emerald-50/10'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="text-xs text-gray-800">{fnt.name}</span>
                        <span className={`text-[10px] text-gray-400 ${fnt.preview}`}>abc</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text color swatch index */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-gray-600 block">Text Palette</span>
                  <div className="grid grid-cols-8 gap-2">
                    {BRAND_PALETTE.map((clr) => (
                      <button
                        key={clr.value}
                        onClick={() => setTextSettings((prev) => ({ ...prev, color: clr.value }))}
                        className={`w-6 h-6 rounded-full border border-gray-200 transition-transform ${
                          textSettings.color.toLowerCase() === clr.value.toLowerCase()
                            ? 'scale-125 ring-2 ring-emerald-500 ring-offset-1'
                            : 'hover:scale-110'
                        }`}
                        style={{ backgroundColor: clr.value }}
                        title={clr.name}
                      />
                    ))}
                    <input
                      type="color"
                      value={textSettings.color}
                      onChange={(e) => setTextSettings((prev) => ({ ...prev, color: e.target.value }))}
                      className="w-6 h-6 rounded-full border border-gray-200 cursor-pointer overflow-hidden p-0 bg-transparent"
                    />
                  </div>
                </div>

                {/* Text specific sliders */}
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wide block">Text Attributes</span>
                  
                  {/* Text size slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Font Height</span>
                      <span className="font-mono text-gray-700">{textSettings.size}px</span>
                    </div>
                    <input
                      type="range"
                      min="12"
                      max="80"
                      value={textSettings.size}
                      onChange={(e) => setTextSettings(prev => ({ ...prev, size: parseInt(e.target.value) }))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  {/* Text opacity */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Text Opacity</span>
                      <span className="font-mono text-gray-700">{Math.round(textSettings.opacity * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={textSettings.opacity * 100}
                      onChange={(e) => setTextSettings(prev => ({ ...prev, opacity: parseInt(e.target.value) / 100 }))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  {/* Text rotation */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Text Rotation</span>
                      <span className="font-mono text-gray-700">{textSettings.rotation}°</span>
                    </div>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={textSettings.rotation}
                      onChange={(e) => setTextSettings(prev => ({ ...prev, rotation: parseInt(e.target.value) }))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  {/* Fine offsets */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Vertical Offset (Y)</span>
                      <span className="font-mono text-gray-700">{Math.round(textSettings.y)}%</span>
                    </div>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      value={textSettings.y}
                      onChange={(e) => setTextSettings(prev => ({ ...prev, y: parseInt(e.target.value) }))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                </div>

                <button
                  onClick={resetTextToCenter}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 border border-gray-200 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/20 text-xs rounded-lg transition-all"
                >
                  <RefreshCw size={12} /> Reset Text Style
                </button>
              </div>
            ) : (
              <div className="text-center py-10 px-4 bg-gray-50/50 rounded-xl border border-gray-100">
                <span className="text-xs text-gray-400 block mb-2">Want custom text branded along your logo?</span>
                <button
                  onClick={() => setIsTextEnabled(true)}
                  className="inline-flex items-center gap-1 py-1.5 px-4 bg-gray-800 hover:bg-gray-900 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                >
                  Enable Brand Slogans
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SLIDERS & PARAMETRIC ADJUSTMENT */}
        {activeTab === 'adjust' && (
          <div className="space-y-5 animate-fade-in">
            {/* Mockup Background Scene Section */}
            <div className="border-b border-gray-100 pb-5 space-y-3">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Mockup Background Scene
              </label>
              
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-gray-100 rounded-lg">
                <button
                  onClick={() => setBackdropType('studio')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-all ${
                    backdropType === 'studio' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  Studio
                </button>
                <button
                  onClick={() => setBackdropType('lifestyle')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-all ${
                    backdropType === 'lifestyle' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  Lifestyle
                </button>
                <button
                  onClick={() => setBackdropType('color')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-all ${
                    backdropType === 'color' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-550 hover:text-gray-800'
                  }`}
                >
                  Solid Color
                </button>
              </div>

              {/* Dynamic Context dependent helper details */}
              {backdropType === 'studio' && (
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Clean, minimalist studio product photography, styled with professional solid shadows.
                </p>
              )}

              {backdropType === 'lifestyle' && (
                <p className="text-[11px] text-indigo-500 leading-relaxed">
                  Realistic lifestyle scene rendering of the product in styled physical surroundings.
                </p>
              )}

              {/* Solid Color Customizer Sub-interface */}
              {backdropType === 'color' && (
                <div className="space-y-3 pt-1">
                  <span className="text-[11px] font-semibold text-gray-500 block">Select backdrop tint:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { name: 'Warm Cream', color: '#FDFBF7' },
                      { name: 'Sand Beige', color: '#EFEFE9' },
                      { name: 'Mint Mist', color: '#F0F5F1' },
                      { name: 'Powder Blue', color: '#EBF1F5' },
                      { name: 'Lavender Rose', color: '#FAEFF5' },
                      { name: 'Slate Gray', color: '#E2E8F0' },
                      { name: 'Deep Clay', color: '#D9CCC0' },
                      { name: 'Sage Green', color: '#BFC8C0' },
                    ].map((p) => {
                      const isSelected = solidBgColor.toLowerCase() === p.color.toLowerCase();
                      return (
                        <button
                          key={p.color}
                          onClick={() => setSolidBgColor(p.color)}
                          className={`w-7 h-7 rounded-sm border relative transition-all ${
                            isSelected ? 'ring-2 ring-indigo-550 border-white' : 'border-gray-200 hover:border-gray-400'
                          }`}
                          style={{ backgroundColor: p.color }}
                          title={p.name}
                        >
                          {isSelected && <Check size={11} className="absolute inset-0 m-auto text-gray-700" />}
                        </button>
                      );
                    })}
                  </div>
                  {/* Custom color input */}
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={solidBgColor}
                      onChange={(e) => setSolidBgColor(e.target.value)}
                      className="w-7 h-7 p-0 border border-gray-200 rounded-sm cursor-pointer"
                    />
                    <input
                      type="text"
                      value={solidBgColor.toUpperCase()}
                      onChange={(e) => setSolidBgColor(e.target.value)}
                      className="w-full text-xs font-mono py-1 px-2 border border-gray-200 rounded-md uppercase"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                Precise Logo Placement
              </label>
              <button
                onClick={resetLogoToCenter}
                className="text-xs text-gray-500 hover:text-indigo-600 flex items-center gap-1 transition-all"
              >
                <RefreshCw size={12} />
                Reset Controls
              </button>
            </div>

            {/* Sliders bundle */}
            <div className="space-y-4">
              {/* Logo scale slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Logo Scale</span>
                  <span className="font-mono text-gray-700">{Math.round(logoSettings.scale * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="250"
                  step="5"
                  value={logoSettings.scale * 100}
                  onChange={(e) => setLogoSettings(prev => ({ ...prev, scale: parseInt(e.target.value) / 100 }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Logo Rotation slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Logo Angle</span>
                  <span className="font-mono text-gray-700">{logoSettings.rotation}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={logoSettings.rotation}
                  onChange={(e) => setLogoSettings(prev => ({ ...prev, rotation: parseInt(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Logo Opacity */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Logo Opacity</span>
                  <span className="font-mono text-gray-700">{Math.round(logoSettings.opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={logoSettings.opacity * 100}
                  onChange={(e) => setLogoSettings(prev => ({ ...prev, opacity: parseInt(e.target.value) / 100 }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Fine horizontal tweak (X offset) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Horizontal Adjust (X)</span>
                  <span className="font-mono text-gray-700">{Math.round(logoSettings.x)}%</span>
                </div>
                <input
                  type="range"
                  min="-120"
                  max="120"
                  value={logoSettings.x}
                  onChange={(e) => setLogoSettings(prev => ({ ...prev, x: parseInt(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Fine vertical tweak (Y offset) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Vertical Adjust (Y)</span>
                  <span className="font-mono text-gray-700">{Math.round(logoSettings.y)}%</span>
                </div>
                <input
                  type="range"
                  min="-120"
                  max="120"
                  value={logoSettings.y}
                  onChange={(e) => setLogoSettings(prev => ({ ...prev, y: parseInt(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            {/* Quick Micro-Shift Buttons */}
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wide block">Nudge Alignment</span>
              <div className="grid grid-cols-3 gap-1">
                <button
                  onClick={() => setLogoSettings(prev => ({ ...prev, x: prev.x - 2 }))}
                  className="py-1 px-2 border border-gray-100 bg-gray-50 rounded text-[10px] font-semibold text-gray-600 hover:bg-gray-100"
                >
                  ← Left
                </button>
                <button
                  onClick={() => setLogoSettings(prev => ({ ...prev, y: prev.y - 2 }))}
                  className="py-1 px-2 border border-gray-100 bg-gray-50 rounded text-[10px] font-semibold text-gray-600 hover:bg-gray-100"
                >
                  ↑ Up
                </button>
                <button
                  onClick={() => setLogoSettings(prev => ({ ...prev, x: prev.x + 2 }))}
                  className="py-1 px-2 border border-gray-100 bg-gray-50 rounded text-[10px] font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Right →
                </button>
                <div />
                <button
                  onClick={() => setLogoSettings(prev => ({ ...prev, y: prev.y + 2 }))}
                  className="py-1 px-2 border border-gray-100 bg-gray-50 rounded text-[10px] font-semibold text-gray-600 hover:bg-gray-100"
                >
                  ↓ Down
                </button>
                <div />
              </div>
            </div>
            
            {/* Advice panel */}
            <div className="rounded-lg bg-indigo-50/50 p-3 text-[10px] text-gray-500 leading-relaxed">
              <strong>Tip:</strong> For natural placement, make sure that your custom logo doesn't extend past the dashed lines of the safe printable container.
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding indicator */}
      <div className="p-4 border-t border-gray-100 text-[10px] text-gray-400 font-mono text-center select-none bg-gray-50/30">
        PRODUCT MOCKUP STUDIO v2.0
      </div>
    </div>
  );
};
