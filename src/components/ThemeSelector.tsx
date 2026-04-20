import React from 'react';
import { THEMES } from '../types';
import { cn } from '../lib/utils';

export function ThemeSelector({ currentTheme, onThemeChange }: { currentTheme: string, onThemeChange: (id: string) => void }) {
  return (
    <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/5">
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={cn(
            "w-6 h-6 rounded-full border-2 transition-all transform hover:scale-110",
            currentTheme === theme.id ? "border-white scale-110" : "border-transparent opacity-60"
          )}
          style={{ backgroundColor: theme.primary }}
          title={theme.name}
        />
      ))}
    </div>
  );
}
