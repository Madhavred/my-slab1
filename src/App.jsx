import React, { useState, useEffect, useCallback } from 'react';
import { Spinner } from './components/Spinner';
import { SwapIcon } from './components/SwapIcon';
import { languages } from './constants/languages';

// --- Main App Component ---

export default function App() {
  // --- State Management ---
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [debounceTimeout, setDebounceTimeout] = useState(null);

  // --- Core Logic ---

  // Translates the input text using the MyMemory API
  const translateText = useCallback(async () => {
    if (!inputText.trim()) {
      setTranslatedText('');
      return;
    }
    
    setIsLoading(true);
    setError(null);

    const langPair = `${sourceLang}|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${langPair}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.responseStatus === 200) {
          setTranslatedText(data.responseData.translatedText);
      } else {
          throw new Error(data.responseDetails || "Translation failed.");
      }
      
    } catch (e) {
      console.error("Translation error:", e);
      setError('Translation failed. Please try again.');
      setTranslatedText('');
    } finally {
      setIsLoading(false);
    }
  }, [inputText, sourceLang, targetLang]);

  // Debounce effect to trigger translation automatically after user stops typing
  useEffect(() => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }
    if (inputText.trim()) {
      setDebounceTimeout(setTimeout(() => {
        translateText();
      }, 500)); // 500ms delay
    }
    
    // Cleanup timeout on unmount
    return () => {
        if (debounceTimeout) {
            clearTimeout(debounceTimeout);
        }
    }
   // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputText, sourceLang, targetLang]); // We only want to re-run when these change


  // --- Handlers ---

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  // --- UI Rendering ---

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center font-sans p-4">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white">Text <span className="text-cyan-400">Translator</span></h1>
          <p className="text-gray-400 mt-2">Free & Simple API Version</p>
        </header>

        {error && <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-6 text-center">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
          {/* Source Language Section */}
          <div className="p-6">
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="bg-gray-700 text-white p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            <textarea
              className="bg-transparent text-white w-full h-48 mt-4 p-2 resize-none focus:outline-none placeholder-gray-500"
              placeholder="Enter text to translate..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          {/* Target Language Section with Swap Button */}
          <div className="p-6 bg-gray-800/50 border-t md:border-t-0 md:border-l border-gray-700 relative">
             <button 
                onClick={handleSwapLanguages} 
                className="absolute top-6 right-6 md:top-1/2 md:-translate-y-1/2 md:left-0 md:-translate-x-1/2 bg-cyan-500 text-white p-2 rounded-full hover:bg-cyan-600 transition-transform duration-300 active:scale-90"
             >
               <SwapIcon />
            </button>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="bg-gray-700 text-white p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            <div className="bg-transparent text-gray-300 w-full h-48 mt-4 p-2 overflow-y-auto">
              {isLoading ? <Spinner /> : translatedText}
            </div>
          </div>
        </div>
        
        <div className="text-center mt-8 text-gray-500">
          <p>Translation appears automatically as you type.</p>
        </div>
      </div>
    </div>
  );
}