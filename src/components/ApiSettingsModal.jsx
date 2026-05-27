import React, { useState } from 'react';
import { X, Key, Check, AlertTriangle, RefreshCw } from 'lucide-react';

export const ApiSettingsModal = ({ isOpen, onClose, onSave }) => {
  const [newsKey, setNewsKey] = useState(localStorage.getItem('VITE_NEWS_API') || '');
  const [geminiKey, setGeminiKey] = useState(localStorage.getItem('VITE_GEMINI_API') || '');
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save to localStorage
    localStorage.setItem('VITE_NEWS_API', newsKey.trim());
    localStorage.setItem('VITE_GEMINI_API', geminiKey.trim());
    
    setTimeout(() => {
      setIsSaving(false);
      if (onSave) onSave();
      onClose();
    }, 800);
  };

  const handleClear = () => {
    localStorage.removeItem('VITE_NEWS_API');
    localStorage.removeItem('VITE_GEMINI_API');
    setNewsKey('');
    setGeminiKey('');
    if (onSave) onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-md animate-fadeIn" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-dark-card border border-dark-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scaleIn z-10">
        
        {/* Header */}
        <div className="p-5 border-b border-dark-border/60 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm md:text-base font-bold text-dark-lightText">Configure Credentials</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-dark-lighter hover:bg-dark-border hover:text-dark-lightText text-dark-text transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-5 space-y-4">
          <div className="text-xs text-dark-text leading-relaxed">
            Configure local credentials to bypass general rate limits and enable real-time Gemini AI news verification. Credentials are saved locally on your device browser and are never transmitted to outside servers.
          </div>

          {/* NewsAPI Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-dark-lightText">
              NewsAPI Key (v2)
            </label>
            <input
              type="password"
              placeholder="e.g. 5d7e6a..."
              value={newsKey}
              onChange={(e) => setNewsKey(e.target.value)}
              className="w-full bg-dark-lighter border border-dark-border text-dark-lightText text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-indigo-500 placeholder-dark-text/45 font-mono"
            />
            <div className="text-[9px] text-dark-text/70">
              Get a free key from <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">newsapi.org</a>. Note: direct browser fetches may face CORS limitations.
            </div>
          </div>

          {/* Gemini API Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-dark-lightText">
              Google Gemini API Key
            </label>
            <input
              type="password"
              placeholder="e.g. AIzaSy..."
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              className="w-full bg-dark-lighter border border-dark-border text-dark-lightText text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-indigo-500 placeholder-dark-text/45 font-mono"
            />
            <div className="text-[9px] text-dark-text/70">
              Get a key from Google AI Studio at <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">aistudio.google.com</a>.
            </div>
          </div>

          {/* Warning */}
          {(newsKey || geminiKey) && (
            <div className="flex gap-2.5 bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl text-[10px] text-amber-400">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                Please protect your credentials. Storing sensitive keys in browser localStorage is intended for private developer testing and portfolio presentations.
              </span>
            </div>
          )}

          {/* Buttons */}
          <div className="pt-2 flex justify-between gap-2.5">
            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 border border-dark-border hover:border-slate-600 bg-dark-lighter text-dark-text hover:text-dark-lightText text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer"
            >
              Clear Keys
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-md shadow-indigo-500/10"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Config</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default ApiSettingsModal;
