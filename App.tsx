
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisResult } from './components/AnalysisResult';
import { Loader } from './components/Loader';
import { analyzeImage } from './services/geminiService';
import { convertFileToBase64 } from './utils/fileUtils';
import { PropertyListings } from './components/PropertyListings';
import { ScanIcon } from './components/icons/ScanIcon';
import { ListIcon } from './components/icons/ListIcon';

type View = 'analyzer' | 'listings';

interface PropertyImage {
  base64: string;
  mimeType: string;
}

const supportedLanguages = [
  { name: 'English' },
  { name: 'Spanish' },
  { name: 'Portuguese' },
  { name: 'Japanese' },
  { name: 'Chinese' },
];

const App: React.FC = () => {
  const [images, setImages] = useState<PropertyImage[]>([]);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<View>('analyzer');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');

  const handleImageUpload = useCallback(async (files: File[]) => {
    try {
      setError(null);
      setAnalysis(null);
      const newImages: PropertyImage[] = await Promise.all(
        files.map(async (file) => ({
          base64: await convertFileToBase64(file),
          mimeType: file.type,
        }))
      );
      setImages((prevImages) => [...prevImages, ...newImages].slice(0, 4));
    } catch (err) {
      setError('Failed to load one or more images. Please try again.');
      setImages([]);
    }
  }, []);
  
  const handleRemoveImage = useCallback((indexToRemove: number) => {
    setImages(prevImages => prevImages.filter((_, index) => index !== indexToRemove));
  }, []);

  const handleAnalyzeClick = useCallback(async () => {
    if (images.length === 0) {
      setError('Please upload at least one image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeImage(images, selectedLanguage);
      setAnalysis(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Analysis failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [images, selectedLanguage]);
  
  const handleReset = useCallback(() => {
    setImages([]);
    setAnalysis(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const renderAnalyzerView = () => (
    <>
      <ImageUploader 
        images={images}
        onImagesUpload={handleImageUpload} 
        onRemoveImage={handleRemoveImage}
      />

      {images.length > 0 && !isLoading && !analysis && (
        <div className="flex flex-col items-center mt-8 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-center mb-3 text-slate-300">Select Analysis Language</h3>
            <div className="flex flex-wrap justify-center gap-2 bg-slate-800/50 border border-slate-700 rounded-lg p-1">
              {supportedLanguages.map((lang) => (
                <button
                  key={lang.name}
                  onClick={() => setSelectedLanguage(lang.name)}
                  aria-pressed={selectedLanguage === lang.name}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${selectedLanguage === lang.name ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleAnalyzeClick}
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100"
          >
            Analyze Property
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center mt-8" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {isLoading && <Loader />}
      
      {analysis && (
        <div className="mt-8">
          <AnalysisResult result={analysis} />
          <div className="mt-6 text-center">
            <button
                onClick={handleReset}
                className="px-8 py-3 text-lg font-semibold text-white bg-slate-600 rounded-lg hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-all duration-300 ease-in-out"
            >
                Reset Analysis
            </button>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Real Estate Property Tools
          </h1>
          <p className="mt-2 text-slate-400">
            Analyze property photos or browse listings from aydpropiedades.cl
          </p>
        </header>

        <nav className="flex justify-center mb-8">
          <div className="flex space-x-2 bg-slate-800/50 border border-slate-700 rounded-lg p-1">
            <button
              onClick={() => setActiveView('analyzer')}
              aria-pressed={activeView === 'analyzer'}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${activeView === 'analyzer' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
            >
              <ScanIcon className="w-5 h-5" />
              Property Analyzer
            </button>
            <button
              onClick={() => setActiveView('listings')}
              aria-pressed={activeView === 'listings'}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${activeView === 'listings' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
            >
              <ListIcon className="w-5 h-5" />
              View Listings
            </button>
          </div>
        </nav>


        <main className="bg-slate-800/50 rounded-2xl shadow-2xl p-6 sm:p-8 backdrop-blur-sm border border-slate-700">
          {activeView === 'analyzer' ? renderAnalyzerView() : <PropertyListings />}
        </main>

        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by Gemini AI. Inspired by aydpropiedades.cl</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
