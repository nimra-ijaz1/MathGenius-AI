
import React, { useState, useRef } from 'react';
import Header from './components/Header';
import SolutionCard from './components/SolutionCard';
import { AppState, MathSolution } from './types';
import { solveMathProblem } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [solution, setSolution] = useState<MathSolution | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImagePreview(reader.result as string);
        processImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (base64: string) => {
    setState(AppState.LOADING);
    setError(null);
    try {
      const result = await solveMathProblem(base64);
      setSolution(result);
      setState(AppState.SOLVED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to analyze the problem. Please try a clearer photo.');
      setState(AppState.ERROR);
    }
  };

  const reset = () => {
    setState(AppState.IDLE);
    setSolution(null);
    setImagePreview(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen pb-12">
      <Header />

      <main className="max-w-4xl mx-auto px-4">
        {state === AppState.IDLE && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6 text-indigo-600">
              <i className="fa-solid fa-camera-retro text-4xl"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Snap a Math Problem</h2>
            <p className="text-gray-500 max-w-md mb-8">
              Take a clear picture of any math problem: calculus, algebra, fractions, and more. 
              Our AI will break it down for you.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg active:scale-95"
              >
                <i className="fa-solid fa-camera"></i>
                Take Photo
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-bold py-4 px-6 rounded-2xl transition-all shadow-sm active:scale-95"
              >
                <i className="fa-solid fa-image"></i>
                Upload Image
              </button>
            </div>
          </div>
        )}

        {(state === AppState.LOADING || state === AppState.SOLVED || state === AppState.ERROR) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Sidebar / Preview on Large screens */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 group">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Problem" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <i className="fa-solid fa-image text-4xl"></i>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={reset}
                      className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors"
                    >
                      <i className="fa-solid fa-rotate-left"></i> Start Over
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Current Problem</span>
                  <button onClick={reset} className="text-indigo-600 text-xs font-bold hover:underline">Clear</button>
                </div>
              </div>
            </div>

            {/* Main Result Content */}
            <div className="lg:col-span-8">
              {state === AppState.LOADING && (
                <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-6 min-h-[400px]">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-800">Analyzing your problem...</h3>
                    <p className="text-gray-500 text-sm mt-2">Our AI is crunching the numbers.</p>
                  </div>
                  <div className="w-full max-w-xs space-y-3">
                    <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 w-2/3 animate-[loading_2s_ease-in-out_infinite]"></div>
                    </div>
                  </div>
                </div>
              )}

              {state === AppState.SOLVED && solution && (
                <SolutionCard solution={solution} />
              )}

              {state === AppState.ERROR && (
                <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i className="fa-solid fa-circle-exclamation text-3xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-red-800">Oops! Something went wrong</h3>
                  <p className="text-red-700 max-w-md mx-auto">{error}</p>
                  <button 
                    onClick={reset}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg active:scale-95"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Hidden File Input */}
      <input 
        type="file" 
        accept="image/*" 
        capture="environment"
        ref={fileInputRef} 
        onChange={handleFileChange}
        className="hidden" 
      />

      {/* Tailwind animation keyframes injected via style */}
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;
