/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Send, Copy, Check, Sparkles, Languages, Type, Share2, Trash2, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tone, Language, TONES, LANGUAGES, THEMES } from './types.ts';
import { transformText } from './lib/gemini.ts';
import { cn } from './lib/utils.ts';
import { InstallPrompt } from './components/InstallPrompt.tsx';
import { ThemeSelector } from './components/ThemeSelector.tsx';
import { CustomSelector } from './components/CustomSelector.tsx';

export default function App() {
  // Persistence keys
  const STORAGE_KEY = 'wolf-board-settings';

  // State
  const [inputText, setInputText] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone>('Professional');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('English');
  const [theme, setTheme] = useState('cyber');
  const [isTransforming, setIsTransforming] = useState(false);
  const [isCopiedId, setIsCopiedId] = useState<string | null>(null);
  const [results, setResults] = useState<{ id: string; text: string; tone: Tone; language: Language }[]>([]);

  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Initialize from storage or share target
  useEffect(() => {
    // 1. Saved settings
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.tone) setSelectedTone(parsed.tone);
        if (parsed.language) setSelectedLanguage(parsed.language);
        if (parsed.theme) setTheme(parsed.theme);
      } catch (e) {
        console.error("Failed to load settings", e);
      }
    }

    // 2. Share Target handling
    const params = new URLSearchParams(window.location.search);
    const sharedText = params.get('text') || params.get('title') || params.get('url');
    if (sharedText) {
      setInputText(sharedText);
      // Clear URL params without refreshing
      window.history.replaceState({}, '', '/');
    }
  }, []);

  // Sync theme colors to CSS variables for neon effects
  useEffect(() => {
    const currentTheme = THEMES.find(t => t.id === theme) || THEMES[0];
    document.documentElement.style.setProperty('--theme-primary', currentTheme.primary);
    document.documentElement.style.setProperty('--theme-secondary', currentTheme.secondary);
    document.documentElement.style.setProperty('--theme-bg', currentTheme.bg);
  }, [theme]);

  // Save settings on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tone: selectedTone,
      language: selectedLanguage,
      theme: theme
    }));
  }, [selectedTone, selectedLanguage, theme]);

  const currentTheme = THEMES.find(t => t.id === theme) || THEMES[0];

  const handleTransform = async () => {
    if (!inputText.trim() || isTransforming) return;

    setIsTransforming(true);
    try {
      const resultText = await transformText(inputText, selectedTone, selectedLanguage);
      const newResult = {
        id: crypto.randomUUID(),
        text: resultText,
        tone: selectedTone,
        language: selectedLanguage
      };
      setResults(prev => [newResult, ...prev]);
    } catch (error) {
      alert("Transformation failed. Please try again.");
    } finally {
      setIsTransforming(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setIsCopiedId(id);
    setTimeout(() => setIsCopiedId(null), 2000);
  };

  const clearEditor = () => {
    if (window.confirm("Clear editor?")) {
      setInputText('');
    }
  };

  const clearResults = () => {
    if (window.confirm("Clear all results?")) {
      setResults([]);
    }
  };

  const deleteResult = (id: string) => {
    setResults(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div 
      className="min-h-screen flex flex-col font-sans transition-colors duration-700"
      style={{ backgroundColor: currentTheme.bg, color: currentTheme.primary }}
    >
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[150px]"
          style={{ backgroundColor: currentTheme.primary }}
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.07, 0.03],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px]"
          style={{ backgroundColor: currentTheme.primary }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-white/5 px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg"
            style={{ 
              backgroundColor: currentTheme.primary,
              boxShadow: `0 0 20px ${currentTheme.primary}44`
            }}
          >
            <span className="font-bold text-black text-xs md:text-sm">WB</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-base md:text-xl tracking-tight leading-tight">Wolf Board</h1>
            <p className="hidden md:block text-[9px] uppercase tracking-widest opacity-40 font-bold">Neon Workspace</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
          <div className="flex items-center gap-2 md:gap-3 pl-2 border-l border-white/10">
            <InstallPrompt />
            <div 
              className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full"
              style={{ 
                backgroundColor: currentTheme.primary,
                boxShadow: `0 0 10px ${currentTheme.primary}`
              }}
            />
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col p-4 md:p-6 max-w-2xl mx-auto w-full relative gap-6">
        {/* Editor Container */}
        <div 
          className="flex-1 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col relative transition-all duration-500"
          style={{ 
            backgroundColor: `${currentTheme.secondary}33`,
            border: `1px solid ${currentTheme.primary}22`,
            boxShadow: `0 20px 50px -12px ${currentTheme.bg}`
          }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-40">
              <Type className="w-3 h-3" />
              <span>Workspace Input</span>
            </div>
            <div className="flex items-center gap-4">
              {inputText && (
                <button 
                  onClick={clearEditor}
                  className="p-1 hover:text-red-400 transition-colors opacity-40 hover:opacity-100"
                  title="Clear"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="relative flex-1 flex flex-col">
            <textarea
              ref={editorRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="What are we writing today?"
              className={cn(
                "w-full flex-1 p-6 md:p-8 pb-24 bg-transparent outline-none resize-none text-base leading-relaxed placeholder:text-white/20 transition-all font-sans",
                isTransforming && "synthesizing-blur select-none pointer-events-none"
              )}
              style={{ color: '#fff' }}
            />

            {/* Inlined Transform Button */}
            <div className="absolute bottom-6 right-6">
              <button
                onClick={handleTransform}
                disabled={!inputText.trim() || isTransforming}
                className={cn(
                  "w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 z-20",
                  inputText.trim() && !isTransforming 
                    ? "text-black shadow-2xl" 
                    : "bg-white/5 text-white/20 cursor-not-allowed border border-white/10"
                )}
                style={inputText.trim() && !isTransforming ? { 
                  backgroundColor: currentTheme.primary,
                  boxShadow: `0 10px 30px ${currentTheme.primary}66`,
                } : {}}
              >
                <Send className={cn("w-6 h-6 md:w-7 md:h-7 transform rotate-45 -translate-y-0.5", isTransforming && "animate-pulse")} />
              </button>
            </div>
            
            <AnimatePresence>
              {isTransforming && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center z-30 backdrop-blur-md"
                  style={{ backgroundColor: `${currentTheme.bg}cc` }}
                >
                  <div className="flex gap-2">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ height: [12, 32, 12] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        className="w-2 rounded-full"
                        style={{ backgroundColor: currentTheme.primary, boxShadow: `0 0 15px ${currentTheme.primary}` }}
                      />
                    ))}
                  </div>
                  <p className="mt-6 font-display font-bold text-sm tracking-[0.4em] uppercase" style={{ color: currentTheme.primary }}>Synthesizing</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Result Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">Transformations</h2>
            {results.length > 0 && (
              <button 
                onClick={clearResults}
                className="text-[9px] uppercase font-bold tracking-widest text-red-500/60 hover:text-red-500 transition-colors"
              >
                Clear History
              </button>
            )}
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {results.map((result) => (
                <motion.div 
                  key={result.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -20 }}
                  className="rounded-3xl border p-6 relative overflow-hidden group neon-border"
                  style={{ 
                    backgroundColor: `${currentTheme.primary}08`,
                    borderColor: `${currentTheme.primary}15`
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-widest font-bold opacity-30 flex items-center gap-2">
                        <Sparkles className="w-3 h-3" />
                        Tone: {result.tone} &middot; {result.language}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(result.text, result.id)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all"
                        style={{ backgroundColor: `${currentTheme.primary}15`, color: currentTheme.primary }}
                      >
                        {isCopiedId === result.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{isCopiedId === result.id ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button 
                        onClick={() => deleteResult(result.id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-stone-700 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans cursor-text selection:bg-white/20">
                    {result.text}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>

            {results.length === 0 && !isTransforming && (
              <div className="flex flex-col items-center justify-center py-12 opacity-20 text-center animate-float">
                <Sparkles className="w-12 h-12 mb-4" />
                <p className="text-[10px] uppercase font-bold tracking-[0.4em]">No transformations yet</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Controls Bar */}
      <div className="sticky bottom-0 z-40 p-6 max-w-2xl mx-auto w-full">
        <div 
          className="rounded-[2.5rem] p-6 flex flex-col gap-6 shadow-2xl border transition-all duration-700"
          style={{ 
            backgroundColor: `${currentTheme.bg}ee`,
            borderColor: `${currentTheme.primary}22`,
            backdropFilter: 'blur(20px)'
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            <CustomSelector 
              label="Tone Style"
              value={selectedTone}
              options={TONES}
              onChange={setSelectedTone}
              icon={<Sparkles className="w-4 h-4" />}
              themeColor={currentTheme.primary}
            />
            <CustomSelector 
              label="Language"
              value={selectedLanguage}
              options={LANGUAGES}
              onChange={setSelectedLanguage}
              icon={<Languages className="w-4 h-4" />}
              themeColor={currentTheme.primary}
            />
          </div>
          
          <div 
            className="h-1 w-20 rounded-full mx-auto opacity-20"
            style={{ backgroundColor: currentTheme.primary }}
          />
        </div>
      </div>

      <footer className="p-8 text-center opacity-10 text-[9px] uppercase tracking-[0.5em] font-bold">
        WOLF BOARD &middot; NEON EDITION
      </footer>
    </div>
  );
}


