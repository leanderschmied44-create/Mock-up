/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ProductMockup, LogoSettings, CustomTextSettings } from './types';
import { PRODUCTS_MOCKUPS } from './data/mockupsData';
import { DEFAULT_LOGOS, getLogoDataUri } from './data/defaultLogos';
import { InteractiveStage } from './components/InteractiveStage';
import { CustomizerPanel } from './components/CustomizerPanel';
import { MerchSuite } from './components/MerchSuite';
import { createMockupComposite, loadImage, getColorizedLogoCanvas } from './utils/canvasHelper';
import { Sparkles, Download, Layers, Play, CheckCircle, Flame, RotateCcw } from 'lucide-react';

export default function App() {
  // App primary States
  const [activeProduct, setActiveProduct] = useState<ProductMockup>(PRODUCTS_MOCKUPS[0]);
  const [selectedDefaultLogoId, setSelectedDefaultLogoId] = useState<string | null>('solstice');
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string | null>(null);
  
  // Custom Controls Active Tab
  const [activeTab, setActiveTab] = useState<'logo' | 'text' | 'adjust'>('logo');

  // Logo Settings State
  const [logoSettings, setLogoSettings] = useState<LogoSettings>({
    x: 0,
    y: 0,
    scale: 1.15,
    rotation: 0,
    opacity: 1.0,
    blendMode: 'normal',
    colorMode: 'original',
    customColor: '#D97706',
  });

  // Custom Text Slogan Settings State
  const [isTextEnabled, setIsTextEnabled] = useState(true);
  const [textSettings, setTextSettings] = useState<CustomTextSettings>({
    text: 'S O L S T I C E  L I F E',
    fontFamily: 'display',
    color: '#D97706',
    size: 26,
    x: 0,
    y: 42, // Sits beneath center logo
    rotation: 0,
    opacity: 0.9,
  });

  // Export State
  const [isGeneratingPackage, setIsGeneratingPackage] = useState(false);
  const [isDownloadingActive, setIsDownloadingActive] = useState(false);

  // backdrop customized settings
  const [backdropType, setBackdropType] = useState<'studio' | 'lifestyle' | 'color'>('studio');
  const [solidBgColor, setSolidBgColor] = useState<string>('#E2E8F0');

  // Logo URIs state
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [colorizedLogoUrl, setColorizedLogoUrl] = useState<string | null>(null);

  // Sync SVG Logo presets
  useEffect(() => {
    if (selectedDefaultLogoId) {
      const activePreset = DEFAULT_LOGOS.find((l) => l.id === selectedDefaultLogoId);
      if (activePreset) {
        let clr = activePreset.color;
        if (logoSettings.colorMode === 'white') clr = '#FFFFFF';
        else if (logoSettings.colorMode === 'black') clr = '#000000';
        else if (logoSettings.colorMode === 'custom') clr = logoSettings.customColor;

        const uri = getLogoDataUri(activePreset, clr);
        setLogoUrl(uri);
      }
    } else {
      setLogoUrl(uploadedLogoUrl);
    }
  }, [selectedDefaultLogoId, uploadedLogoUrl, logoSettings.colorMode, logoSettings.customColor]);

  // Sync uploaded PNG/JPG color tints
  useEffect(() => {
    if (selectedDefaultLogoId) {
      setColorizedLogoUrl(null);
      return;
    }

    if (!uploadedLogoUrl) {
      setColorizedLogoUrl(null);
      return;
    }

    if (logoSettings.colorMode === 'original') {
      setColorizedLogoUrl(uploadedLogoUrl);
      return;
    }

    const img = new Image();
    img.onload = () => {
      try {
        const canvas = getColorizedLogoCanvas(img, logoSettings.colorMode, logoSettings.customColor);
        setColorizedLogoUrl(canvas.toDataURL());
      } catch (err) {
        console.error('Failed to tint custom logo', err);
        setColorizedLogoUrl(uploadedLogoUrl);
      }
    };
    img.src = uploadedLogoUrl;
  }, [uploadedLogoUrl, selectedDefaultLogoId, logoSettings.colorMode, logoSettings.customColor]);

  // Handler for custom file logo uploads
  const handleLogoUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedLogoUrl(reader.result);
        setUploadedLogoName(file.name);
        setSelectedDefaultLogoId(null); // Deselect default presets
        setLogoSettings((prev) => ({
          ...prev,
          colorMode: 'original', // reset tint on new upload so they see their initial file colors
          x: 0,
          y: 0,
          scale: 1.0,
          rotation: 0,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Helper: Composites and triggers download of a single specific product
  const handleDownloadProduct = async (product: ProductMockup) => {
    try {
      const activeLogoSrc = colorizedLogoUrl || logoUrl;
      let logoImg: HTMLImageElement | null = null;
      if (activeLogoSrc) {
        logoImg = await loadImage(activeLogoSrc);
      }

      const canvas = await createMockupComposite({
        product,
        logoImg,
        logoSettings,
        textSettings,
        isTextEnabled,
        canvasResolution: 1200, // Export high resolution 1200x1200px
        backdropType,
        solidBgColor,
      });

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png', 0.95));
      if (!blob) return;

      const link = document.createElement('a');
      link.download = `mockup_${product.id}_studio.png`;
      link.href = URL.createObjectURL(blob);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error('Composite compilation failed', err);
      alert('Failed to generate high-resolution mockup image. Please verify your assets.');
    }
  };

  // Triggers download for the currently active stage product
  const handleDownloadActive = async () => {
    setIsDownloadingActive(true);
    await handleDownloadProduct(activeProduct);
    setIsDownloadingActive(false);
  };

  // Loops and downloads high-res files of ALL 4 PRODUCTS simultaneously
  const handleDownloadAllProducts = async () => {
    setIsGeneratingPackage(true);
    try {
      for (const prod of PRODUCTS_MOCKUPS) {
        await handleDownloadProduct(prod);
        // Small delay between programmatic downloads to prevent browsers blocking multiple pops
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
    } catch (err) {
      console.error('Bundle package packaging failed', err);
    } finally {
      setIsGeneratingPackage(false);
    }
  };

  // Resets full brand session to startup defaults
  const handleResetSession = () => {
    if (confirm('Are you sure you want to restore the default Solstice brand presets?')) {
      setSelectedDefaultLogoId('solstice');
      setUploadedLogoUrl(null);
      setUploadedLogoName(null);
      setLogoSettings({
        x: 0,
        y: 0,
        scale: 1.15,
        rotation: 0,
        opacity: 1.0,
        blendMode: 'normal',
        colorMode: 'original',
        customColor: '#D97706',
      });
      setIsTextEnabled(true);
      setTextSettings({
        text: 'S O L S T I C E  L I F E',
        fontFamily: 'display',
        color: '#D97706',
        size: 26,
        x: 0,
        y: 42,
        rotation: 0,
        opacity: 0.9,
      });
      setBackdropType('studio');
      setSolidBgColor('#E2E8F0');
      setActiveTab('logo');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-800 font-sans" id="studio-app-root">
      {/* 1. Studio Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white shadow-3xs shrink-0 select-none">
        {/* Core title and branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Flame size={18} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-gray-950 flex items-center gap-1.5 leading-none">
              Logo Mockup Studio
            </h1>
            <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">
              E-commerce Collaterals Lab
            </p>
          </div>
        </div>

        {/* Global actions: Reset defaults / Batch Export */}
        <div className="flex items-center gap-3">
          {/* Reset standard button */}
          <button
            onClick={handleResetSession}
            className="p-2 border border-gray-200 hover:border-red-200 text-gray-500 hover:text-red-600 hover:bg-red-50/10 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
            title="Reset to default brand layout"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Reset Workspace</span>
          </button>

          {/* Export full package ZIP style */}
          <button
            onClick={handleDownloadAllProducts}
            disabled={isGeneratingPackage}
            className="py-2 px-3 border border-indigo-200 hover:bg-indigo-55 bg-indigo-50/40 text-indigo-700 hover:bg-indigo-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs"
          >
            {isGeneratingPackage ? (
              <>
                <div className="w-3 h-3 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin" />
                <span>Exporting Suite...</span>
              </>
            ) : (
              <>
                <Layers size={13} />
                <span>Download All Mockups</span>
              </>
            )}
          </button>

          {/* Export currently active stage product */}
          <button
            onClick={handleDownloadActive}
            disabled={isDownloadingActive}
            className="py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            {isDownloadingActive ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Compiling Canvas...</span>
              </>
            ) : (
              <>
                <Download size={13} />
                <span>Download Active Mockup</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* 2. Primary Workspace Split */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 bg-white">
        {/* Left Side: Sidebar Controls */}
        <aside className="w-full lg:w-[380px] border-r border-gray-200 flex flex-col shrink-0 min-h-0">
          <CustomizerPanel
            logoSettings={logoSettings}
            setLogoSettings={setLogoSettings}
            textSettings={textSettings}
            setTextSettings={setTextSettings}
            isTextEnabled={isTextEnabled}
            setIsTextEnabled={setIsTextEnabled}
            onLogoUpload={handleLogoUpload}
            selectedDefaultLogoId={selectedDefaultLogoId}
            setSelectedDefaultLogoId={setSelectedDefaultLogoId}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            backdropType={backdropType}
            setBackdropType={setBackdropType}
            solidBgColor={solidBgColor}
            setSolidBgColor={setSolidBgColor}
          />
        </aside>

        {/* Right Side: Large Viewer Split */}
        <main className="flex-1 flex flex-col min-h-0">
          {/* Active Product Studio Interactive Artboard */}
          <div className="flex-1 min-h-0">
            <InteractiveStage
              product={activeProduct}
              logoUrl={logoUrl}
              logoSettings={logoSettings}
              setLogoSettings={setLogoSettings}
              textSettings={textSettings}
              setTextSettings={setTextSettings}
              isTextEnabled={isTextEnabled}
              colorizedLogoUrl={colorizedLogoUrl}
              backdropType={backdropType}
              solidBgColor={solidBgColor}
            />
          </div>
        </main>
      </div>

      {/* 3. Bottom synchronous Merch Collection Shelf */}
      <footer className="shrink-0 select-none border-t border-gray-200 bg-white">
        <MerchSuite
          logoUrl={logoUrl}
          logoSettings={logoSettings}
          textSettings={textSettings}
          isTextEnabled={isTextEnabled}
          colorizedLogoUrl={colorizedLogoUrl}
          activeProductId={activeProduct.id}
          onSelectProduct={setActiveProduct}
          onDownloadProduct={handleDownloadProduct}
          backdropType={backdropType}
          solidBgColor={solidBgColor}
        />
      </footer>
    </div>
  );
}
