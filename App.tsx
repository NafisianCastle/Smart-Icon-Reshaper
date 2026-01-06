
import React, { useState } from 'react';
import { FormatType, TransformationResult } from './types';
import { FORMATS } from './constants';
import { reshapeIcon } from './services/geminiService';

const Header: React.FC = () => (
  <header className="py-8 px-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
    <div className="max-w-6xl mx-auto flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-orange-500/20">
          R
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">IconReshaper <span className="text-orange-500">AI</span></h1>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Professional Asset Studio</p>
        </div>
      </div>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="py-12 px-6 border-t border-slate-800 text-center">
    <p className="text-slate-500 text-sm">Powered by Gemini 2.5 Flash Image &bull; © 2024 IconReshaper AI</p>
  </footer>
);

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<FormatType>(FormatType.FB_PROFILE);
  const [results, setResults] = useState<TransformationResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("File too large. Please upload an image under 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setMimeType(file.type);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;
    setIsProcessing(true);
    setError(null);

    try {
      const { imageUrl, rationale } = await reshapeIcon(selectedImage, mimeType, selectedFormat);
      const newResult: TransformationResult = {
        id: Math.random().toString(36).substr(2, 9),
        imageUrl: imageUrl,
        format: selectedFormat,
        timestamp: Date.now(),
        rationale: rationale
      };
      setResults([newResult, ...results]);
    } catch (err) {
      setError("Failed to process image. Please check your connection and try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-semibold mb-4 text-white">1. Upload Source Icon</h2>
              <div className="relative group">
                <div className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all ${
                  selectedImage ? 'border-orange-500/50 bg-orange-500/5' : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                }`}>
                  {selectedImage ? (
                    <div className="relative w-full aspect-square max-w-[200px] mb-4">
                      <img src={selectedImage} alt="Preview" className="w-full h-full object-contain rounded-lg shadow-2xl" />
                      <button 
                        onClick={() => setSelectedImage(null)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-lg"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="bg-slate-700 p-4 rounded-full mb-4 inline-block">
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                      </div>
                      <p className="text-slate-300 font-medium">Click to upload image</p>
                      <p className="text-slate-500 text-sm mt-1">Supports PNG, JPG (Max 5MB)</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>
            </section>

            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-semibold mb-4 text-white">2. Select Target Format</h2>
              <div className="grid grid-cols-2 gap-3">
                {FORMATS.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      selectedFormat === format.id 
                      ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.15)]' 
                      : 'border-slate-800 bg-slate-800/30 hover:bg-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-2xl mb-2">{format.icon}</div>
                    <div className="font-semibold text-sm text-white">{format.label}</div>
                    <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">{format.aspectRatio} Aspect</div>
                  </button>
                ))}
              </div>
            </section>

            <button
              onClick={handleGenerate}
              disabled={!selectedImage || isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] ${
                !selectedImage || isProcessing 
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                : 'bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 shadow-lg shadow-orange-500/25'
              }`}
            >
              {isProcessing ? (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Analyzing & Reshaping...</span>
                </div>
              ) : (
                'Generate Asset'
              )}
            </button>

            {error && <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">{error}</div>}
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white flex items-center">
              Generated Results
              {results.length > 0 && <span className="ml-3 px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded-full">{results.length}</span>}
            </h2>
            
            {results.length === 0 ? (
              <div className="h-[500px] bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl flex flex-col items-center justify-center text-slate-600 text-center p-8">
                <div className="bg-slate-800/50 p-6 rounded-full mb-4">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
                <h3 className="text-lg font-medium text-slate-500">No assets yet</h3>
                <p className="max-w-xs text-sm mt-2">Upload an icon and select a format to see AI-generated transformations and design analysis here.</p>
              </div>
            ) : (
              <div className="space-y-6 overflow-y-auto max-h-[800px] pr-2 custom-scrollbar">
                {results.map((result) => (
                  <div key={result.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group shadow-xl">
                    <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{FORMATS.find(f => f.id === result.format)?.icon}</span>
                        <div>
                          <div className="text-sm font-bold text-white">{FORMATS.find(f => f.id === result.format)?.label}</div>
                          <div className="text-[10px] text-slate-500 uppercase">{new Date(result.timestamp).toLocaleTimeString()}</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDownload(result.imageUrl, `reshaped-${result.format}-${result.id}.png`)}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition-colors flex items-center space-x-2 text-sm font-medium"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="p-6 flex items-center justify-center bg-checkered bg-slate-950">
                      <img 
                        src={result.imageUrl} 
                        alt="Transformed Result" 
                        className={`shadow-2xl max-w-full h-auto ${result.format === FormatType.APP_ICON ? 'rounded-[20%] shadow-black/50' : 'rounded-lg'}`} 
                        style={{ maxHeight: '400px' }}
                      />
                    </div>
                    {result.rationale && (
                      <div className="p-5 bg-slate-950/50 border-t border-slate-800">
                        <div className="flex items-start space-x-3">
                          <div className="mt-1 bg-orange-500/20 p-1 rounded">
                            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-1">Design Insight</h4>
                            <p className="text-sm text-slate-300 leading-relaxed italic">"{result.rationale}"</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        .bg-checkered {
          background-image: linear-gradient(45deg, #1e293b 25%, transparent 25%), 
                            linear-gradient(-45deg, #1e293b 25%, transparent 25%), 
                            linear-gradient(45deg, transparent 75%, #1e293b 75%), 
                            linear-gradient(-45deg, transparent 75%, #1e293b 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
}
