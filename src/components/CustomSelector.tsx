import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface Option {
  value: string;
  label: string;
}

interface CustomSelectorProps {
  options: string[];
  value: string;
  onChange: (value: any) => void;
  label: string;
  icon: React.ReactNode;
  themeColor?: string;
}

export function CustomSelector({ options, value, onChange, label, icon, themeColor = "#6366f1" }: CustomSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-2 flex-1" ref={containerRef}>
      <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 ml-1">
        {label}
      </label>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300",
            "bg-elegant-card border text-xs font-semibold",
            isOpen 
              ? "border-white/10 ring-4" 
              : "border-white/5 hover:border-white/10"
          )}
          style={isOpen ? { boxShadow: `0 0 0 4px ${themeColor}22`, borderColor: `${themeColor}66` } : {}}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div 
              className={cn(
                "p-1.5 rounded-lg transition-colors flex-shrink-0",
                isOpen ? "bg-white/10" : "bg-white/5"
              )}
              style={isOpen ? { color: themeColor } : { color: '#78716c' }}
            >
              {icon}
            </div>
            <span className="text-stone-300 truncate">{value}</span>
          </div>
          <ChevronDown 
            className={cn("w-4 h-4 text-stone-600 transition-transform duration-300", isOpen && "rotate-180")} 
            style={isOpen ? { color: themeColor } : {}}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute bottom-full mb-3 left-0 right-0 z-50 overflow-hidden rounded-2xl glass-card shadow-2xl p-1.5 border border-white/10"
              style={{ backgroundColor: 'rgba(5, 5, 5, 0.95)', backdropFilter: 'blur(10px)' }}
            >
              <div className="max-h-60 overflow-y-auto custom-scrollbar">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      onChange(option);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs transition-all",
                      value === option 
                        ? "font-bold" 
                        : "text-stone-400 hover:bg-white/5 hover:text-white"
                    )}
                    style={value === option ? { backgroundColor: `${themeColor}15`, color: themeColor } : {}}
                  >
                    {option}
                    {value === option && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
